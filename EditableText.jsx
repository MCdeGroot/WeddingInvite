import { useEffect, useRef } from 'react';

export default function EditableText({ as: Tag = 'p', storageKey, defaultText, style, className }) {
  const ref = useRef(null);

  // SSR-safe: server renders `defaultText`; any saved edit is applied after mount.
  useEffect(() => {
    if (!ref.current) return;
    let saved = null;
    try {
      saved = localStorage.getItem(storageKey);
    } catch {
      // ignore
    }
    if (saved !== null) ref.current.textContent = saved;
  }, [storageKey]);

  const handleBlur = (e) => {
    try {
      localStorage.setItem(storageKey, e.currentTarget.textContent);
    } catch {
      // ignore
    }
  };

  return (
    <Tag
      ref={ref}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      onBlur={handleBlur}
      style={style}
      className={className}
    >
      {defaultText}
    </Tag>
  );
}
