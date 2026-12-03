import { createTheme, responsiveFontSizes } from '@mui/material/styles';

// Palette taken from the old Wix site: teal dot logo, burgundy / teal / grey circles.
// Colours are tuned to meet WCAG 2.2 AA contrast (1.4.3 / 1.4.11):
//   primary #1f6f67 → 5.7:1 on the cream background, 6.0:1 with white text on it
//   text.secondary #5b5b63 → 6.5:1 on cream
const TEAL = '#1f6f67';
const FOCUS = '#1d1d1f'; // focus ring: 16:1 on cream/white (white ring is used on teal surfaces)

let theme = createTheme({
  palette: {
    primary: { main: TEAL, contrastText: '#ffffff' },
    secondary: { main: '#8b1e2d' },
    text: { primary: '#1d1d1f', secondary: '#5b5b63' },
    background: { default: '#fbfaf8', paper: '#ffffff' },
  },
  typography: {
    fontFamily: '"Work Sans", "Helvetica Neue", Arial, sans-serif',
    // Body copy at 16px with generous line height (1.4.8 / 1.4.12 friendly)
    body1: { lineHeight: 1.65 },
    body2: { lineHeight: 1.6 },
    h1: { fontWeight: 700, letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, letterSpacing: '-0.015em' },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 500 },
    // Small text no smaller than 14px
    overline: { fontWeight: 600, letterSpacing: '0.1em', fontSize: '0.875rem' },
    caption: { fontSize: '0.875rem', lineHeight: 1.5 },
  },
  shape: { borderRadius: 6 },
  components: {
    // Subtitles are styling, not headings: keep the heading outline clean (1.3.1)
    MuiTypography: { defaultProps: { variantMapping: { subtitle1: 'p', subtitle2: 'p' } } },
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          // Keeps focused elements and anchors clear of the sticky navbar (2.4.11)
          scrollPaddingTop: 96,
        },
        // Comfortable line length for running text: about 75 characters at most (1.4.8)
        // :where() keeps the rule at zero specificity, so a component can opt out with maxWidth: 'none'
        ':where(p.MuiTypography-body1, p.MuiTypography-body2, li)': { maxWidth: '62ch' },
        // Visible keyboard focus everywhere (2.4.7 / 2.4.13)
        ':focus-visible': { outline: `3px solid ${FOCUS}`, outlineOffset: 2 },
        // Respect reduced-motion preferences (2.3.3)
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            animationIterationCount: '1 !important',
            transitionDuration: '0.01ms !important',
            scrollBehavior: 'auto !important',
          },
        },
      },
    },
    // MUI removes the native outline on buttons/links; restore a clear ring
    MuiButtonBase: {
      styleOverrides: {
        root: { '&.Mui-focusVisible': { outline: `3px solid ${FOCUS}`, outlineOffset: 2 } },
      },
    },
    MuiButton: { styleOverrides: { root: { borderRadius: 999, minHeight: 40 } } },
    MuiLink: { defaultProps: { underline: 'always' } },
    MuiPaper: { defaultProps: { elevation: 0 } },
    MuiCard: {
      styleOverrides: { root: { border: '1px solid rgba(0,0,0,0.12)' } },
    },
  },
});

theme = responsiveFontSizes(theme);
export default theme;
