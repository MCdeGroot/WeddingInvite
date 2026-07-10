import { useEffect, useRef } from 'react';

const STORAGE_PREFIX = 'euc-pos-';

export default function DraggableBox({ dragKey, defaultPos, frameRef, editable = true, children }) {
  const boxRef = useRef(null);

  // SSR-safe: server + first client render use defaultPos; the saved position is
  // applied to the DOM after mount (drag also mutates box.style directly).
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_PREFIX + dragKey) || 'null');
      if (saved && saved.left) {
        box.style.left = saved.left;
        box.style.top = saved.top;
      }
    } catch {
      // ignore
    }
  }, [dragKey]);

  const handlePointerDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const frame = frameRef.current;
    const box = boxRef.current;
    if (!frame || !box) return;

    const rect = frame.getBoundingClientRect();
    const bx = box.getBoundingClientRect();
    const offX = e.clientX - bx.left;
    const offY = e.clientY - bx.top;
    const handle = e.currentTarget;
    handle.setPointerCapture(e.pointerId);

    const move = (ev) => {
      const leftPct = ((ev.clientX - rect.left - offX) / rect.width) * 100;
      const topPct = ((ev.clientY - rect.top - offY) / rect.height) * 100;
      box.style.left = Math.max(0, Math.min(96, leftPct)) + '%';
      box.style.top = Math.max(0, Math.min(96, topPct)) + '%';
    };
    const up = () => {
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', up);
      try {
        localStorage.setItem(
          STORAGE_PREFIX + dragKey,
          JSON.stringify({ left: box.style.left, top: box.style.top }),
        );
      } catch {
        // ignore
      }
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', up);
  };

  return (
    <div
      ref={boxRef}
      className="euc-drag"
      style={{ position: 'absolute', left: defaultPos.left, top: defaultPos.top }}
    >
      {editable && (
        <div className="draghandle" title="Versleep" onPointerDown={handlePointerDown}>
          ⬌
        </div>
      )}
      {children}
    </div>
  );
}
