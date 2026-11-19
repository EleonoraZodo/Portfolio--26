import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Chip, Container, Grid2 as Grid, Link, Paper, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { story } from '../data/content';

function Credit({ image }) {
  return (
    <Typography component="figcaption" variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
      Photo by{' '}
      <Link href={image.authorUrl} target="_blank" rel="noopener" color="inherit">{image.author}</Link>
      {' '}on{' '}
      <Link href={image.sourceUrl} target="_blank" rel="noopener" color="inherit">Unsplash</Link>
    </Typography>
  );
}

/** Renders **double-asterisk** spans as bold key words. */
function Rich({ text }) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) =>
    i % 2 === 1 ? <Box key={i} component="strong" sx={{ color: 'text.primary', fontWeight: 600 }}>{part}</Box> : part
  );
}

/**
 * Framed box that scrolls on its own (tablet/desktop), so the timeline
 * doesn't stretch the page. On phones it flows with the page, since
 * nested scrolling is awkward on touch screens.
 */
function TimelineScroller({ children }) {
  return (
    // Outer frame holds the border; the scrollbar lives inside it, inset from the edge
    <Box
      sx={{
        position: 'relative',
        border: { sm: '1px solid' },
        borderColor: { sm: 'divider' },
        borderRadius: { sm: 4 },
        py: { sm: 2 },
        pr: { sm: 2.5 },
      }}
    >
      <Box
        tabIndex={0}
        role="region"
        aria-label="My journey timeline (scrollable)"
        sx={{
          maxHeight: { sm: '58vh' },
          overflowY: { sm: 'auto' },
          pl: { sm: 3 },
          pr: { sm: 3 },
          pt: { sm: 1 },
          pb: { sm: 4 },
          // Slim scrollbar: no arrow buttons, shorter track, rounded thumb
          '&::-webkit-scrollbar': { width: 6 },
          '&::-webkit-scrollbar-button': { display: 'none', height: 0 },
          '&::-webkit-scrollbar-track': { background: 'transparent', marginBlock: '48px' },
          // Thumb at 55% black → 4.7:1 on cream (non-text contrast 1.4.11)
          '&::-webkit-scrollbar-thumb': { background: 'rgba(0,0,0,0.55)', borderRadius: 3 },
          '&::-webkit-scrollbar-thumb:hover': { background: '#1f6f67' },
          '@supports not selector(::-webkit-scrollbar)': { scrollbarWidth: 'thin', scrollbarColor: 'rgba(0,0,0,0.55) transparent' },
          '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 },
        }}
      >
        {children}
      </Box>
      {/* Bottom fade hints there is more to scroll */}
      <Box
        sx={{
          display: { xs: 'none', sm: 'block' },
          position: 'absolute', left: 1, right: 40, bottom: 16, height: 40, pointerEvents: 'none',
          background: 'linear-gradient(to bottom, rgba(251,250,248,0), rgba(251,250,248,1))',
        }}
      />
    </Box>
  );
}

/** Vertical, place-based personal timeline. */
function PathTimeline({ steps }) {
  return (
    <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, position: 'relative' }}>
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <Box component="li" key={s.place} sx={{ position: 'relative', pl: 5, pb: last ? 0 : 5 }}>
            {/* connector + dot */}
            {!last && (
              <Box sx={{ position: 'absolute', left: 9, top: 22, bottom: 0, width: 2, bgcolor: 'rgba(42,140,130,0.25)' }} />
            )}
            <Box
              sx={{
                position: 'absolute', left: 0, top: 4, width: 20, height: 20, borderRadius: '50%',
                bgcolor: last ? 'primary.main' : 'background.default', border: '3px solid', borderColor: 'primary.main',
              }}
            />
            {/* Text beside the photo on tablet/desktop, stacked on phones */}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 2, sm: 3 }} alignItems="flex-start">
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="overline" color="primary" sx={{ lineHeight: 1.4, display: 'block' }}>{s.when}</Typography>
              <Typography variant="h5" component="h2" sx={{ mb: 1 }}>{s.place}</Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.75 }}><Rich text={s.text} /></Typography>
            </Box>
            {s.image && (
              <Box
                component="figure"
                sx={{ m: 0, flexShrink: 0, width: s.image.portrait ? { xs: 140, sm: 150 } : { xs: 240, sm: 220 } }}
              >
                {/* Uncropped, in the photo's own orientation, so the subject stays fully visible */}
                <Box
                  component="img"
                  src={s.image.src}
                  alt={s.image.alt}
                  loading="lazy"
                  sx={{ width: '100%', height: 'auto', borderRadius: 3, display: 'block' }}
                />
                <Credit image={s.image} />
              </Box>
            )}
            </Stack>
          </Box>
        );
      })}
    </Box>
  );
}

function FactCard({ text }) {
  return (
    <Paper elevation={0} sx={{ height: '100%', p: 3, borderRadius: 4, bgcolor: '#f6f3ea' }}>
      <Typography sx={{ lineHeight: 1.6 }}>{text}</Typography>
    </Paper>
  );
}

export default function Story() {
  const { image, facts } = story;
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      <Grid container spacing={{ xs: 4, md: 8 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Box component="figure" sx={{ m: 0, maxWidth: 320, position: { md: 'sticky' }, top: { md: 104 } }}>
            <Box
              component="img"
              src={image.src}
              alt={image.alt}
              sx={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', borderRadius: 4, display: 'block' }}
            />
            <Credit image={image} />
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Typography variant="h2" component="h1" sx={{ mb: 1.5 }}>
            My Journey
          </Typography>
          <Typography variant="h5" component="p" color="primary" sx={{ mb: 3 }}>
            Designing technologies for collective well-being, moved by the ambition to improve our human condition.
          </Typography>
          <Typography variant="h6" component="p" color="text.secondary" sx={{ fontWeight: 400, mb: 6, whiteSpace: 'pre-line' }}>
            {story.intro}
          </Typography>

          <TimelineScroller>
            <PathTimeline steps={story.path} />
          </TimelineScroller>

          {/* Random facts */}
          <Typography variant="h4" component="h2" sx={{ mt: 10, mb: 3 }}>{facts.title}</Typography>
          <Grid container spacing={2.5}>
            {facts.items.map((f) => (
              <Grid key={f} size={{ xs: 12, sm: 6 }}>
                <FactCard text={f} />
              </Grid>
            ))}
          </Grid>

          <Paper
            elevation={0}
            sx={{
              mt: 2.5, p: { xs: 3, md: 4 }, borderRadius: 4, bgcolor: 'primary.main', color: '#fff',
            }}
          >
            <Typography sx={{ fontSize: { xs: '1.1rem', md: '1.3rem' }, fontWeight: 500, letterSpacing: '0.04em', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
              {facts.closing}
            </Typography>
          </Paper>

          <Typography variant="h5" component="h2" sx={{ mt: 8, mb: 2 }}>Toolbox</Typography>
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
            {story.skills.map((s) => <Chip key={s} label={s} />)}
          </Stack>

          <Button component={RouterLink} to="/projects" variant="contained" size="large" endIcon={<ArrowForwardIcon />} sx={{ mt: 8 }}>
            See my work
          </Button>
        </Grid>
      </Grid>
    </Container>
  );
}
