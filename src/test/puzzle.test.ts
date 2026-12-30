import { describe, expect, it } from 'vitest';
import { swapTiles, isSolved, shuffleTiles } from '@/components/noroyesh/puzzle';
describe('Nine-piece swap puzzle', () => {
  it('exchanges the two selected pieces without moving other pieces', () => {
    expect(swapTiles([0,1,2,3,4,5,6,7,8], 0, 8)).toEqual([8,1,2,3,4,5,6,7,0]);
  });
  it('only completes with all nine pieces in order', () => {
    expect(isSolved([0,1,2,3,4,5,6,7,8])).toBe(true);
    expect(isSolved([1,0,2,3,4,5,6,7,8])).toBe(false);
    expect(isSolved([])).toBe(false);
  });
  it('starts with nine unique pieces not already solved', () => {
    const tiles = shuffleTiles();
    expect([...tiles].sort()).toEqual([0,1,2,3,4,5,6,7,8]);
    expect(isSolved(tiles)).toBe(false);
  });
});
