import { invoke } from '@tauri-apps/api/tauri';
import { TimeBlock, AwEvent } from '../lib/types';

export const useRecallrStore = () => {
  // Simple functional bridge for MVP
  return {
    async fetchFromAW(): Promise<AwEvent[]> {
      try {
        return await invoke<AwEvent[]>('fetch_aw_events');
      } catch (error) {
        console.error('Failed to fetch from AW:', error);
        return [];
      }
    },

    async testGreet(name: string): Promise<string> {
      return await invoke<string>('greet', { name });
    }
  };
};
