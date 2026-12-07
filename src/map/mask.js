// A land mask of the whole world, one bit per half-degree cell, row 0 at the north edge.

/** Unpack { width, height, bounds, bits } (bits as base64) into something isLand can read. */
export function readMask({ width, height, bounds, bits }) {
  const raw = atob(bits), bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const [[west, south], [east, north]] = bounds;
  return { width, height, west, north, cell: (east - west) / width, bytes, rows: (north - south) / ((east - west) / width) };
}

/** Is the cell under [lon, lat] land? */
export function isLand(mask, lon, lat) {
  const col = Math.floor((lon - mask.west) / mask.cell), row = Math.floor((mask.north - lat) / mask.cell);
  if (col < 0 || row < 0 || col >= mask.width || row >= mask.height) return false;
  const i = row * mask.width + col;
  return (mask.bytes[i >> 3] >> (i & 7)) & 1 ? true : false;
}

/** Is cell (col, row) land? */
export const landAt = (mask, col, row) => {
  if (col < 0 || row < 0 || col >= mask.width || row >= mask.height) return false;
  const i = row * mask.width + col;
  return ((mask.bytes[i >> 3] >> (i & 7)) & 1) === 1;
};
