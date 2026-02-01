import { TimeBlock } from './types';
import { differenceInMinutes, parseISO } from 'date-fns';

/**
 * Logic to merge adjacent or overlapping blocks of the same category
 * This is a core part of the "Shadow Calendar" logic.
 */
export function mergeBlocks(blocks: TimeBlock[]): TimeBlock[] {
  if (blocks.length <= 1) return blocks;

  // Sort by start time
  const sorted = [...blocks].sort((a, b) => 
    parseISO(a.startTime).getTime() - parseISO(b.startTime).getTime()
  );

  const merged: TimeBlock[] = [];
  let current = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const next = sorted[i];
    
    const currentEnd = parseISO(current.endTime);
    const nextStart = parseISO(next.startTime);
    
    // If same category AND gap < 5 minutes, merge them
    if (current.category === next.category && 
        differenceInMinutes(nextStart, currentEnd) < 5) {
      current = {
        ...current,
        endTime: next.endTime,
        evidence: [...current.evidence, ...next.evidence]
      };
    } else {
      merged.push(current);
      current = next;
    }
  }
  
  merged.push(current);
  return merged;
}
