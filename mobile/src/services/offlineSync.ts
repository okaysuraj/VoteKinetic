// Persist encrypted ballots offline and retry them when the dashboard requests a sync.
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Network from 'expo-network';
import { voteApi } from '../api/elections';
import { ApiError } from '../api/request';

const QUEUE_KEY = '@vote_queue';

interface QueuedVote {
  electionId: string;
  encryptedPayload: string;
  token: string;
}

async function readQueue(): Promise<QueuedVote[]> {
  const stored = await AsyncStorage.getItem(QUEUE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export class OfflineSyncService {
  static async pendingCount() {
    return (await readQueue()).length;
  }

  static async queueOrSendVote(electionId: string, encryptedPayload: string, token: string) {
    const network = await Network.getNetworkStateAsync();
    if (network.isConnected && network.isInternetReachable) {
      const result = await voteApi.submit(electionId, token, encryptedPayload);
      return { status: 'sent' as const, ...result };
    }

    const queue = await readQueue();
    queue.push({ electionId, encryptedPayload, token });
    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
    return { status: 'queued' as const, message: 'Vote will sync when online.' };
  }

  static async syncQueue() {
    const network = await Network.getNetworkStateAsync();
    if (!network.isConnected) return;

    const queue = await readQueue();
    if (queue.length === 0) return;
    const remaining: QueuedVote[] = [];

    for (const vote of queue) {
      try {
        await voteApi.submit(vote.electionId, vote.token, vote.encryptedPayload);
      } catch (error) {
        // Expired tokens and closed elections cannot succeed on a later retry.
        const rejected = error instanceof ApiError && [400, 403].includes(error.status);
        if (rejected) {
          console.warn('Queued ballot permanently rejected by server:', error.status, error.message);
        } else {
          remaining.push(vote);
        }
      }
    }

    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(remaining));
  }
}
