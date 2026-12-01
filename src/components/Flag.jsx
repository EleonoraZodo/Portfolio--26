import { Box } from '@mui/material';

// Simple, inline SVG flags (emoji flags don't render on Windows).
// EU countries only: English is shown with Ireland, the EU's English-speaking member state.
const FLAGS = {
  en: { // Ireland: green, white, orange (vertical)
    title: 'Ireland',
    body: (
      <>
        <rect width="1" height="2" x="0" fill="#169b62" />
        <rect width="1" height="2" x="1" fill="#ffffff" />
        <rect width="1" height="2" x="2" fill="#ff883e" />
      </>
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
      {flag.body}
    </Box>
  );
}
