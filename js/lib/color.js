const DARK = '#23282b';
const LIGHT = '#ffffff';

function toLinear(channel) {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const [red, green, blue] = [1, 3, 5].map((start) => toLinear(parseInt(hex.slice(start, start + 2), 16) / 255));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function contrast(first, second) {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

export function isLight(background) {
  return contrast(background, DARK) >= contrast(background, LIGHT);
}

export function inkFor(background) {
  return isLight(background) ? DARK : LIGHT;
}

export function readableInk(background, preferred, minimumContrast) {
  return contrast(background, preferred) >= minimumContrast ? preferred : inkFor(background);
}
