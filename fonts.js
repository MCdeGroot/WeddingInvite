export const FONT_STACKS = {
  'Brittany Signature': "'Brittany Signature', cursive",
  'Pinyon Script': "'Pinyon Script', cursive",
  'Sacramento': "'Sacramento', cursive",
  'Alex Brush': "'Alex Brush', cursive",
  'Cormorant Garamond': "'Cormorant Garamond', serif",
  'Montserrat': "'Montserrat', sans-serif",
};

export const SCRIPT_FONT_OPTIONS = ['Brittany Signature', 'Pinyon Script', 'Sacramento', 'Alex Brush'];

export const LINE_FONT_OPTIONS = [
  'Cormorant Garamond',
  'Montserrat',
  'Sacramento',
  'Pinyon Script',
  'Alex Brush',
  'Brittany Signature',
];

export function fontStack(name, fallback) {
  return FONT_STACKS[name] || FONT_STACKS[fallback];
}
