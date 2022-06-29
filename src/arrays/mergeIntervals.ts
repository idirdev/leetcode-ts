/**
 * #56 Merge Intervals (Medium)
 *
 * Given an array of intervals where intervals[i] = [start_i, end_i],
 * merge all overlapping intervals and return an array of the
 * non-overlapping intervals that cover all the intervals in the input.
 *
 * Time: O(n log n)  |  Space: O(n)
 */
export function merge(intervals: number[][]): number[][] {
  if (intervals.length <= 1) return intervals;

  // Sort by start time
  intervals.sort((a, b) => a[0] - b[0]);

  const merged: number[][] = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    const current = intervals[i];
    const last = merged[merged.length - 1];

    if (current[0] <= last[1]) {
      // Overlapping -- extend the end
      last[1] = Math.max(last[1], current[1]);
    } else {
      // Non-overlapping -- push new interval
      merged.push(current);
    }
  }

  return merged;
}

// Example: merge([[1,3],[2,6],[8,10],[15,18]]) => [[1,6],[8,10],[15,18]]
