// Tabulation and Tallying Service for VoteKinetic elections.

import { prisma } from '../db/prisma';
import { EncryptionService } from './encryption.service';

/**
 * Represents the vote counts and elimination state for a single round of Instant Runoff Voting.
 */
export interface RoundResult {
  /** Sequential round number starting at 1 */
  round: number;
  /** Candidate ID to accumulated active vote count mapping for this round */
  tallies: Record<string, number>;
  /** Candidate ID eliminated at the conclusion of this round (if any) */
  eliminated?: string;
  /** Candidate ID declared the winner in this round (if threshold achieved) */
  winner?: string;
}

/**
 * Composite tally result returned after complete ballot decryption and tabulation.
 */
export interface TallyResult {
  /** ID of the tabulated election */
  electionId: string;
  /** Election type: SINGLE_CHOICE, MULTI_CHOICE, or RANKED */
  electionType: string;
  /** Total raw ballot records submitted */
  totalVotes: number;
  /** Number of ballots successfully decrypted and matching valid candidate IDs */
  validVotes: number;
  /** Final candidate vote counts (Candidate ID -> count) */
  tally: Record<string, number>;
  /** Round-by-round tabulation logs for RANKED choice elections */
  rankedRounds?: RoundResult[];
  /** Candidate ID of the victorious contender (if determined) */
  winnerId?: string;
}

/**
 * Core business service responsible for decrypting votes, validating ballots,
 * and executing tabulation algorithms.
 */
export class TallyService {
  /**
   * Parses decrypted vote payload, tolerating both JSON structures and raw candidate ID strings.
   * Supports shapes:
   * - `{ candidateId: string }`
   * - `{ candidateIds: string[] }`
   * - `{ rankings: string[] }`
   * - Raw string `'candidate_abc123'`
   *
   * @param decrypted - Decrypted UTF-8 string payload
   * @returns Normalized object with candidateId, candidateIds, or rankings
   */
  static parsePayload(decrypted: string): { candidateId?: string; candidateIds?: string[]; rankings?: string[] } {
    const trimmed = decrypted.trim();
    try {
      const parsed = JSON.parse(trimmed);
      if (typeof parsed === 'string') {
        return { candidateId: parsed };
      }
      if (typeof parsed === 'object' && parsed !== null) {
        if (Array.isArray(parsed)) {
          return { rankings: parsed, candidateIds: parsed };
        }
        if (parsed.candidateId) {
          return { candidateId: parsed.candidateId };
        }
        if (Array.isArray(parsed.candidateIds)) {
          return { candidateIds: parsed.candidateIds };
        }
        if (Array.isArray(parsed.rankings)) {
          return { rankings: parsed.rankings };
        }
        if (Array.isArray(parsed.ranking)) {
          return { rankings: parsed.ranking };
        }
        if (Array.isArray(parsed.selected)) {
          return { candidateIds: parsed.selected };
        }
      }
    } catch {
      // Not JSON, treat as raw candidate ID string
    }
    return { candidateId: trimmed };
  }

  /**
   * Tabulates an election by decrypting its private key, decrypting all cast votes,
   * validating selections against the official candidate roster, and calculating results.
   *
   * @param electionId - Unique identifier of the election
   * @returns Promise resolving to the complete TallyResult
   * @throws {Error} If election is not found, not CLOSED, or lacks an encrypted private key
   */
  static async tallyElection(electionId: string): Promise<TallyResult> {
    const election = await prisma.election.findUnique({
      where: { id: electionId },
      include: { candidates: true, votes: true }
    });

    if (!election) throw new Error('Election not found');
    if (election.status !== 'CLOSED') throw new Error('Election must be CLOSED before tallying');
    if (!election.encryptedPrivateKey) throw new Error('Election private key is missing');

    const privateKey = EncryptionService.decryptPrivateKey(election.encryptedPrivateKey);

    const candidates = election.candidates;
    const candidateIds = new Set(candidates.map(c => c.id));
    const results: Record<string, number> = {};
    candidates.forEach(c => (results[c.id] = 0));

    let validVotes = 0;
    const rankedBallots: string[][] = [];

    for (const vote of election.votes) {
      try {
        const decryptedPayload = EncryptionService.decryptVote(vote.encryptedPayload, privateKey);
        const parsed = this.parsePayload(decryptedPayload);

        if (election.type === 'RANKED') {
          const preferences = (parsed.rankings || (parsed.candidateId ? [parsed.candidateId] : []))
            .filter(id => candidateIds.has(id));

          if (preferences.length > 0) {
            rankedBallots.push(preferences);
            validVotes++;
          }
        } else if (election.type === 'MULTI_CHOICE') {
          const selections = (parsed.candidateIds || (parsed.candidateId ? [parsed.candidateId] : []))
            .filter(id => candidateIds.has(id));

          if (selections.length > 0) {
            selections.forEach(cId => {
              results[cId] = (results[cId] || 0) + 1;
            });
            validVotes++;
          }
        } else {
          // SINGLE_CHOICE
          const choice = parsed.candidateId || (parsed.candidateIds && parsed.candidateIds[0]);
          if (choice && candidateIds.has(choice)) {
            results[choice] = (results[choice] || 0) + 1;
            validVotes++;
          }
        }
      } catch (err) {
        console.error(`Failed to decrypt vote ${vote.id}:`, err);
      }
    }

    if (election.type === 'RANKED') {
      const { rounds, winnerId, finalTallies } = this.calculateInstantRunoff(
        candidates.map(c => c.id),
        rankedBallots
      );
      return {
        electionId: election.id,
        electionType: election.type,
        totalVotes: election.votes.length,
        validVotes,
        tally: finalTallies,
        rankedRounds: rounds,
        winnerId
      };
    }

    // Determine top winner for single/multi choice
    let winnerId: string | undefined;
    let highestVotes = -1;
    for (const [cId, count] of Object.entries(results)) {
      if (count > highestVotes) {
        highestVotes = count;
        winnerId = cId;
      }
    }

    return {
      electionId: election.id,
      electionType: election.type,
      totalVotes: election.votes.length,
      validVotes,
      tally: results,
      winnerId
    };
  }

  /**
   * Executes the Instant Runoff Voting (IRV) algorithm for Ranked-Choice ballots.
   * In each round, votes are tallied based on each voter's highest-ranked remaining candidate.
   * If any candidate wins a strict majority (>50%), they win. Otherwise, the candidate with the
   * fewest votes is eliminated and their votes redistribute to the voter's next choice.
   *
   * @param allCandidates - List of candidate IDs participating in the contest
   * @param ballots - Array of ballots, where each ballot is an ordered preference list of candidate IDs
   * @returns Object containing round history, declared winner, and final tallies
   * @private
   */
  private static calculateInstantRunoff(
    allCandidates: string[],
    ballots: string[][]
  ): { rounds: RoundResult[]; winnerId?: string; finalTallies: Record<string, number> } {
    const rounds: RoundResult[] = [];
    const activeCandidates = new Set(allCandidates);
    let roundNum = 1;
    let currentBallots = ballots.map(b => [...b]);

    while (activeCandidates.size > 0) {
      const tallies: Record<string, number> = {};
      activeCandidates.forEach(c => (tallies[c] = 0));

      let activeVotesThisRound = 0;
      for (const ballot of currentBallots) {
        // Find top active candidate for this ballot
        while (ballot.length > 0 && !activeCandidates.has(ballot[0])) {
          ballot.shift();
        }
        if (ballot.length > 0) {
          const topChoice = ballot[0];
          tallies[topChoice] = (tallies[topChoice] || 0) + 1;
          activeVotesThisRound++;
        }
      }

      // Check for majority winner (> 50%)
      let leadingCandidate: string | undefined;
      let leadingVotes = -1;
      let minVotes = Infinity;
      let minCandidate: string | undefined;

      for (const c of activeCandidates) {
        const count = tallies[c] || 0;
        if (count > leadingVotes) {
          leadingVotes = count;
          leadingCandidate = c;
        }
        if (count < minVotes) {
          minVotes = count;
          minCandidate = c;
        }
      }

      const hasMajority = activeVotesThisRound > 0 && leadingVotes > activeVotesThisRound / 2;
      const isLastRemaining = activeCandidates.size <= 2;

      if (hasMajority || isLastRemaining || minVotes === leadingVotes) {
        rounds.push({
          round: roundNum,
          tallies: { ...tallies },
          winner: leadingCandidate
        });
        return {
          rounds,
          winnerId: leadingCandidate,
          finalTallies: tallies
        };
      }

      // Eliminate lowest candidate
      const eliminated = minCandidate!;
      rounds.push({
        round: roundNum,
        tallies: { ...tallies },
        eliminated
      });

      activeCandidates.delete(eliminated);
      roundNum++;
    }

    const defaultTallies: Record<string, number> = {};
    allCandidates.forEach(c => (defaultTallies[c] = 0));
    return { rounds, finalTallies: defaultTallies };
  }
}
