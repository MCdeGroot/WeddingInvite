import { BRITTANY_FONT_SRC } from './assets';

// Returned as a plain CSS string and rendered inside a <style> tag by the
// component. This avoids Next.js's restriction on importing global .css files
// from arbitrary components, and works during SSR (no flash of unstyled hover
// states) because the tag is part of the server-rendered markup.
export const css = `
@font-face {
  font-family: 'Brittany Signature';
  src: url('${BRITTANY_FONT_SRC}') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

.euc-invite a { color: #5a6b57; text-decoration: none; }
.euc-invite a:hover { color: #3f4b3d; }

.euc-invite #euc-nav a.navlink { position: relative; }
.euc-invite #euc-nav a.navlink::after {
  content: '';
  position: absolute;
  left: 0;
  right: 100%;
  bottom: -4px;
  height: 1px;
  background: #6b7a66;
  transition: right 0.3s ease;
}
.euc-invite #euc-nav a.navlink:hover::after { right: 0; }

.euc-invite .euc-drag { position: absolute; }
.euc-invite .euc-drag .draghandle {
  position: absolute;
  left: -32px;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  color: #6b7a66;
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid rgba(107, 122, 102, 0.4);
  border-radius: 5px;
  opacity: 0;
  cursor: grab;
  transition: opacity 0.18s;
  touch-action: none;
  user-select: none;
}
.euc-invite .euc-drag:hover .draghandle { opacity: 1; }
.euc-invite .euc-drag .draghandle:active { cursor: grabbing; }
.euc-invite .euc-drag [contenteditable]:focus {
  outline: 1px dashed rgba(107, 122, 102, 0.6);
  outline-offset: 6px;
}

.euc-invite .tweaks-toggle {
  position: absolute;
  right: 20px;
  bottom: 20px;
  z-index: 20;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(107, 122, 102, 0.4);
  background: rgba(255, 255, 255, 0.85);
  color: #3f4b3d;
  font-size: 18px;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}
.euc-invite .tweaks-toggle:hover { background: #fff; }

.euc-invite .tweaks-panel {
  position: absolute;
  right: 20px;
  bottom: 76px;
  z-index: 20;
  width: 280px;
  max-height: calc(100vh - 110px);
  overflow-y: auto;
  background: rgba(255, 255, 255, 0.97);
  border: 1px solid rgba(107, 122, 102, 0.25);
  border-radius: 10px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  padding: 16px;
  font-family: 'Montserrat', sans-serif;
  color: #3f4b3d;
}
.euc-invite .tweaks-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 500;
  font-size: 14px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 10px;
}
.euc-invite .tweaks-close {
  border: none;
  background: none;
  cursor: pointer;
  font-size: 14px;
  color: #6b7a66;
  line-height: 1;
}
.euc-invite .tweaks-section {
  padding: 10px 0;
  border-top: 1px solid rgba(107, 122, 102, 0.15);
}
.euc-invite .tweaks-section:first-of-type { border-top: none; }
.euc-invite .tweaks-section h3 {
  margin: 0 0 8px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #6b7a66;
}
.euc-invite .tweaks-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  margin-bottom: 8px;
}
.euc-invite .tweaks-field:last-child { margin-bottom: 0; }
.euc-invite .tweaks-field select,
.euc-invite .tweaks-field input[type='range'] { width: 100%; }
.euc-invite .tweaks-field select {
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  padding: 4px;
  border-radius: 5px;
  border: 1px solid rgba(107, 122, 102, 0.3);
}

@media (max-width: 640px) {
  .euc-invite#euc-frame { background-size: 150% auto !important; background-position: right top !important; }
  .euc-invite #euc-nav { padding: 14px 18px !important; gap: 14px !important; flex-wrap: wrap !important; }
  .euc-invite #euc-nav .navlinks { gap: 16px !important; }
  .euc-invite #euc-nav a.navlink { font-size: 13px !important; letter-spacing: 0.14em !important; }
  .euc-invite#euc-frame h1 { white-space: normal !important; letter-spacing: 0.02em !important; font-size: clamp(44px, 15vw, 80px) !important; }
}
`;
