export function swapTiles(tiles: number[], a: number, b: number): number[] {
  const next = [...tiles];
  const first = next[a], second = next[b];
  if (first === undefined || second === undefined) return next;
  next[a] = second; next[b] = first;
  return next;
}
export function isSolved(tiles: number[]): boolean {
  return tiles.length === 9 && tiles.every((tile, index) => tile === index);
}
export function shuffleTiles(): number[] {
  const tiles = Array.from({ length: 9 }, (_, i) => i);
  for (let i = 8; i > 0; i--) {
    const next = swapTiles(tiles, i, Math.floor(Math.random() * (i + 1)));
    tiles.splice(0, 9, ...next);
  }
  return isSolved(tiles) ? swapTiles(tiles, 0, 1) : tiles;
}
