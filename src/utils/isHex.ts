export default function isHex(s: string) {
  console.log(s);
  try {
    let value = parseInt(s, 16);
    return !isNaN(value);
  } catch (e) {
    return false;
  }
}
