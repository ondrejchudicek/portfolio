export default function isHex(s: string) {
  try {
    const value = parseInt(s, 16);
    return !isNaN(value);
  } catch (_) {
    return false;
  }
}
