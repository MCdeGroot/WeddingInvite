'use client';

import { useRef, useState } from 'react';
import Navbar from './Navbar';
import DraggableBox from './DraggableBox';
import EditableText from './EditableText';
import TweaksPanel from './TweaksPanel';
import { useLocalStorageState } from './useLocalStorageState';
import { fontStack } from './fonts';
import { EUCALYPTUS_SRC } from './assets';
import { css } from './styles';

const GOOGLE_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Montserrat:wght@400;500&family=Pinyon+Script&family=Sacramento&display=swap';

const DEFAULT_TWEAKS = {
  nameFont: 'Brittany Signature',
  taglineFont: 'Cormorant Garamond',
  taglineSize: 24,
  dateFont: 'Cormorant Garamond',
  dateSize: 48,
  eucalyptusSize: 88,
};

const DEFAULT_LINKS = [
  { href: '#rsvp', label: 'RSVP' },
  { href: '#programma', label: 'Programma' },
  { href: '#details', label: 'Details' },
];

/**
 * Self-contained wedding-invite hero for Next.js (App or Pages router).
 *
 * Props (all optional):
 *   names         – default text for the big script line   ("Mathijs & Maaike")
 *   tagline       – default text for line 1                 ("Wij gaan trouwen")
 *   date          – default text for line 2                 ("27.08.2026")
 *   links         – nav items [{ href, label }, ...]
 *   editable      – show drag handles + Tweaks panel (default true).
 *                   Set false for a locked, guest-facing page.
 *   storagePrefix – reserved for future multi-instance isolation.
 */
export default function WeddingInvite({
  names = 'Mathijs & Maaike',
  tagline = 'Wij gaan trouwen',
  date = '27.08.2026',
  links = DEFAULT_LINKS,
  editable = true,
}) {
  const frameRef = useRef(null);
  const [tweaks, setTweaks] = useLocalStorageState('euc-tweaks', DEFAULT_TWEAKS);
  const [panelOpen, setPanelOpen] = useState(false);

  const nameFont = fontStack(tweaks.nameFont, 'Brittany Signature');
  const taglineFont = fontStack(tweaks.taglineFont, 'Cormorant Garamond');
  const dateFont = fontStack(tweaks.dateFont, 'Cormorant Garamond');

  return (
    <div
      id="euc-frame"
      className="euc-invite"
      ref={frameRef}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#f1f1ef',
        backgroundImage: `url('${EUCALYPTUS_SRC}')`,
        backgroundSize: `${tweaks.eucalyptusSize}% auto`,
        backgroundPosition: 'right top',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden',
      }}
    >
      {/* Scoped styles + web fonts — rendered inline so no global CSS import or
          _document / layout edits are required. */}
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />

      <Navbar logoFont={nameFont} links={links} />

      <DraggableBox dragKey="names" defaultPos={{ left: '7.5%', top: '48%' }} frameRef={frameRef} editable={editable}>
        <EditableText
          as="h1"
          storageKey="euc-text-names"
          defaultText={names}
          style={{
            margin: 0,
            fontFamily: nameFont,
            fontWeight: 400,
            color: '#2f2f2f',
            fontSize: 'clamp(46px, 8.4vw, 100px)',
            lineHeight: 1,
            letterSpacing: '0.02em',
            whiteSpace: 'nowrap',
          }}
        />
      </DraggableBox>

      <DraggableBox dragKey="tagline" defaultPos={{ left: '7.5%', top: '64%' }} frameRef={frameRef} editable={editable}>
        <EditableText
          storageKey="euc-text-tagline"
          defaultText={tagline}
          style={{
            margin: 0,
            fontFamily: taglineFont,
            fontWeight: 500,
            fontSize: `${tweaks.taglineSize}px`,
            letterSpacing: '0.36em',
            textTransform: 'uppercase',
            color: '#5a6b57',
          }}
        />
      </DraggableBox>

      <DraggableBox dragKey="date" defaultPos={{ left: '7.5%', top: '69%' }} frameRef={frameRef} editable={editable}>
        <EditableText
          storageKey="euc-text-date"
          defaultText={date}
          style={{
            margin: 0,
            fontFamily: dateFont,
            fontStyle: 'italic',
            fontSize: `${tweaks.dateSize}px`,
            letterSpacing: '0.06em',
            color: '#7a8577',
          }}
        />
      </DraggableBox>

      {editable && (
        <>
          <button
            type="button"
            className="tweaks-toggle"
            onClick={() => setPanelOpen((open) => !open)}
            aria-label="Tweaks"
            title="Tweaks"
          >
            ⚙
          </button>
          {panelOpen && (
            <TweaksPanel tweaks={tweaks} onChange={setTweaks} onClose={() => setPanelOpen(false)} />
          )}
        </>
      )}
    </div>
  );
}
