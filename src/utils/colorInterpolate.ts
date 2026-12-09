import isHex from './isHex';

export default function interpolate(
  color1: string,
  color2: string,
  percent: number,
) {
  if (
    !isHex(color1) ||
    !isHex(color2) ||
    color1.length !== 6 ||
    color2.length !== 6
  )
    return color2;

  // Convert the hex colors to RGB values
  const r1 = parseInt(color1.substring(0, 2), 16);
  const g1 = parseInt(color1.substring(2, 4), 16);
  const b1 = parseInt(color1.substring(4, 6), 16);

  const r2 = parseInt(color2.substring(0, 2), 16);
  const g2 = parseInt(color2.substring(2, 4), 16);
  const b2 = parseInt(color2.substring(4, 6), 16);

  // Interpolate the RGB values
  const r = Math.round(r1 + (r2 - r1) * percent);
  const g = Math.round(g1 + (g2 - g1) * percent);
  const b = Math.round(b1 + (b2 - b1) * percent);

  // Convert the interpolated RGB values back to a hex color
  return ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
