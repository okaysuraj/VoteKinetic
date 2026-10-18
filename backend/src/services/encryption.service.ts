// Cryptographic service for VoteKinetic election security.

import crypto from 'crypto';

/**
 * Service class handling all asymmetric and symmetric cryptographic operations
 * across election setup, ballot casting, and tally decryption.
 */
export class EncryptionService {
  /**
   * Generates a raw RSA-2048 key pair in PEM format for an election.
   *
   * @returns {{ publicKey: string, privateKey: string }} SPKI public key and PKCS8 private key
   */
  static generateKeyPair() {
    const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
      modulusLength: 2048,
      publicKeyEncoding: {
        type: 'spki',
        format: 'pem'
      },
      privateKeyEncoding: {
        type: 'pkcs8',
        format: 'pem'
      }
    });

    return { publicKey, privateKey };
  }

  /**
   * Generates an election key pair and securely seals the private key using AES-256-GCM.
   * Only the encrypted private key is persisted to the database.
   *
   * @returns {{ publicKey: string, encryptedPrivateKey: string }} Public key and cipher-wrapped private key
   */
  static generateElectionKeyPair() {
    const { publicKey, privateKey } = this.generateKeyPair();
    const encryptedPrivateKey = this.encryptPrivateKey(privateKey);
    return { publicKey, encryptedPrivateKey };
  }

  /**
   * Encrypts a vote payload using the election's public key (RSA PKCS#1 v1.5 padding).
   * Typically executed on the client voter device; provided on the server for testing and utilities.
   *
   * @param payload - Plaintext vote string (e.g. JSON representation of selected candidates)
   * @param publicKey - PEM-encoded RSA public key
   * @returns Base64-encoded encrypted ciphertext
   */
  static encryptVote(payload: string, publicKey: string): string {
    const buffer = Buffer.from(payload, 'utf8');
    const encrypted = crypto.publicEncrypt(
      {
        key: publicKey,
        padding: crypto.constants.RSA_PKCS1_PADDING,
      },
      buffer
    );
    return encrypted.toString('base64');
  }

  /**
   * Decrypts an encrypted vote ciphertext using the election's decrypted private key.
   *
   * @param encryptedPayload - Base64-encoded encrypted vote string
   * @param privateKey - PEM-encoded RSA private key
   * @returns Decrypted UTF-8 vote payload string
   */
  static decryptVote(encryptedPayload: string, privateKey: string): string {
    const buffer = Buffer.from(encryptedPayload, 'base64');
    const decrypted = crypto.privateDecrypt(
      {
        key: privateKey,
        padding: crypto.constants.RSA_PKCS1_PADDING,
      },
      buffer
    );
    return decrypted.toString('utf8');
  }

  /**
   * Generates a SHA-256 cryptographic digest of a payload for tamper-evidence and receipts.
   *
   * @param payload - Input string to hash
   * @returns Hexadecimal SHA-256 digest
   */
  static hashPayload(payload: string): string {
    return crypto.createHash('sha256').update(payload).digest('hex');
  }

  /**
   * Retrieves the master key used to wrap election private keys.
   * Enforces mandatory configuration in production environments.
   *
   * @private
   * @returns Master key string
   * @throws {Error} If MASTER_KEY is not defined in production
   */
  private static getMasterKey(): string {
    const masterKey = process.env.MASTER_KEY;
    if (!masterKey) {
      if (process.env.NODE_ENV === 'production') {
        throw new Error('FATAL: MASTER_KEY environment variable is required in production.');
      }
      console.warn('⚠️ WARNING: Using fallback MASTER_KEY. Please set MASTER_KEY in your .env file.');
      return 'default_dev_master_key_change_me_in_prod';
    }
    return masterKey;
  }

  /**
   * Encrypts the election RSA private key using AES-256-GCM authenticated encryption.
   * Returns a composite token formatted as `iv:authTag:ciphertext`.
   *
   * @param privateKey - Raw PEM-encoded RSA private key
   * @returns Encrypted string formatted as `${iv}:${authTag}:${encrypted}`
   */
  static encryptPrivateKey(privateKey: string): string {
    const masterKey = this.getMasterKey();
    const key = crypto.createHash('sha256').update(String(masterKey)).digest('base64').substring(0, 32);
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

    let encrypted = cipher.update(privateKey, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const authTag = cipher.getAuthTag().toString('hex');

    return `${iv.toString('hex')}:${authTag}:${encrypted}`;
  }

  /**
   * Decrypts an AES-256-GCM encrypted private key token.
   * Verifies the authentication tag to ensure data integrity and authenticity.
   *
   * @param encryptedData - Composite string formatted as `iv:authTag:ciphertext`
   * @returns Decrypted PEM-encoded RSA private key string
   */
  static decryptPrivateKey(encryptedData: string): string {
    const masterKey = this.getMasterKey();
    const key = crypto.createHash('sha256').update(String(masterKey)).digest('base64').substring(0, 32);

    const parts = encryptedData.split(':');
    const iv = Buffer.from(parts[0], 'hex');
    const authTag = Buffer.from(parts[1], 'hex');
    const encrypted = parts[2];

    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(authTag);

    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
  }
}
