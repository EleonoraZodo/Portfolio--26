import { useId } from 'react';
import { Box } from '@mui/material';

// Simple, inline SVG flags (emoji flags don't render on Windows).
const FLAGS = {
  en: { // United Kingdom: Union Jack. Built per instance because its clip paths need unique ids.
    body: (id) => (
      <svg x="0" y="0" width="3" height="2" viewBox="0 0 60 30" preserveAspectRatio="none">
        <clipPath id={`${id}-s`}><path d="M0,0 v30 h60 v-30 z" /></clipPath>
        <clipPath id={`${id}-t`}><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
        <g clipPath={`url(#${id}-s)`}>
          <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" strokeWidth="6" />
          <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}-t)`} stroke="#c8102e" strokeWidth="4" />
          <path d="M30,0 v30 M0,15 h60" stroke="#ffffff" strokeWidth="10" />
          <path d="M30,0 v30 M0,15 h60" stroke="#c8102e" strokeWidth="6" />
        </g>
      </svg>
    ),
  },
  fr: { // France: blue, white, red (vertical)
    body: (
      <>
        <rect width="1" height="2" x="0" fill="#0055a4" />
        <rect width="1" height="2" x="1" fill="#ffffff" />
        <rect width="1" height="2" x="2" fill="#ef4135" />
      </>
    ),
  },
  nl: { // Netherlands: red, white, blue (horizontal)
    body: (
      <>
        <rect width="3" height="0.667" y="0" fill="#ae1c28" />
        <rect width="3" height="0.667" y="0.667" fill="#ffffff" />
        <rect width="3" height="0.667" y="1.333" fill="#21468b" />
      </>
    ),
  },
  de: { // Germany: black, red, gold (horizontal)
    body: (
      <>
        <rect width="3" height="0.667" y="0" fill="#000000" />
        <rect width="3" height="0.667" y="0.667" fill="#dd0000" />
        <rect width="3" height="0.667" y="1.333" fill="#ffce00" />
      </>
    ),
  },
  it: { // Italy: green, white, red (vertical)
    body: (
      <>
        <rect width="1" height="2" x="0" fill="#009246" />
        <rect width="1" height="2" x="1" fill="#ffffff" />
        <rect width="1" height="2" x="2" fill="#ce2b37" />
      </>
    ),
  },
  es: { // Spain: red, yellow (double height), red — simplified, without the coat of arms
    body: (
      <>
        <rect width="3" height="0.5" y="0" fill="#aa151b" />
        <rect width="3" height="1" y="0.5" fill="#f1bf00" />
        <rect width="3" height="0.5" y="1.5" fill="#aa151b" />
      </>
    ),
  },
};

/** Decorative flag next to a language name (hidden from screen readers, the name says it all). */
export default function Flag({ code, width = 22 }) {
  const id = `flag${useId().replace(/:/g, '')}`;
  const flag = FLAGS[code];
  if (!flag) return null;
  return (
    <Box
      component="svg"
      viewBox="0 0 3 2"
      aria-hidden="true"
      focusable="false"
      sx={{
        width,
        height: (width * 2) / 3,
        display: 'block',
        flexShrink: 0,
        borderRadius: '2px',
        // thin outline so white stripes stay visible on light backgrounds
        boxShadow: '0 0 0 1px rgba(0,0,0,0.18)',
      }}
    >
      {typeof flag.body === 'function' ? flag.body(id) : flag.body}
    </Box>
  );
}
