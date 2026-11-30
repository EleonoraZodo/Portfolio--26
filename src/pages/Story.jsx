import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Grid2 as Grid, Link, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { visuallyHidden } from '@mui/utils';
import { useLang } from '../i18n';

function Credit({ image }) {
  const { t } = useLang();
  // "Photo by {author} on {source}" with both names as links, in any word order
  const parts = t('story.photoBy').split(/(\{author\}|\{source\})/);
  return (
    <Typography component="figcaption" variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
      {parts.map((p, i) => {
        if (p === '{author}') return <Link key={i} href={image.authorUrl} target="_blank" rel="noopener" color="inherit">{image.author}</Link>;
        if (p === '{source}') return <Link key={i} href={image.sourceUrl} target="_blank" rel="noopener" color="inherit">Unsplash</Link>;
        return p;
      })}
    </Typography>
  );
}

/** Renders **bold** key words and [link text](url) inside plain text. */
function Rich({ text }) {
  const { t } = useLang();
  return text.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const bold = part.match(/^\*\*(.+)\*\*$/);
    if (bold) return <Box key={i} component="strong" sx={{ color: 'text.primary', fontWeight: 600 }}>{bold[1]}</Box>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <Link key={i} href={link[2]} target="_blank" rel="noopener" sx={{ fontWeight: 600 }}>
          {link[1]}
          <Box component="span" sx={visuallyHidden}> {t('a11y.newTab')}</Box>
        </Link>
      );
    }
    return part;
  });
}

function GalleryCard({ item }) {
  const frame = { m: 0, display: 'flex', flexDirection: 'column', bgcolor: '#fff', border: '1px solid rgba(0,0,0,0.12)', borderRadius: 4, overflow: 'hidden' };
  // Text-only card (no photo): a plain box with a teal accent instead of a figure
  if (!item.image) {
    return (
      <Box sx={{ ...frame, borderTop: '4px solid', borderTopColor: 'primary.main' }}>
        <Typography color="text.secondary" sx={{ p: 2.5, lineHeight: 1.65 }}>
          <Rich text={item.text} />
        </Typography>
      </Box>
    );
  }
  return (
    <Box component="figure" sx={frame}>
      <Box component="img" src={item.image} alt={item.alt} loading="lazy" sx={{ width: '100%', height: 'auto', display: 'block' }} />
      <Typography component="figcaption" color="text.secondary" sx={{ p: 2.5, lineHeight: 1.65 }}>
        <Rich text={item.text} />
      </Typography>
    </Box>
  );
}

/**
 * Framed box that scrolls on its own (tablet/desktop), so the timeline
 * doesn't stretch the page. On phones it flows with the page, since
 * nested scrolling is awkward on touch screens.
 */
function TimelineScroller({ children }) {
  const { t } = useLang();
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
        aria-label={t('story.timelineAria')}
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


export default function Story() {
  const { t, c } = useLang();
  const { story } = c;
  const { facts } = story;
  return (
    // Single column, kept to a comfortable reading width
    <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
      <Box>
          <Typography variant="h2" component="h1" sx={{ mb: 1.5 }}>
            {t('story.title')}
          </Typography>
          <Typography variant="h5" component="p" color="primary" sx={{ mb: 3 }}>
            {t('story.vision')}
          </Typography>
          <Typography variant="h6" component="p" color="text.secondary" sx={{ fontWeight: 400, mb: 6, whiteSpace: 'pre-line' }}>
            {story.intro}
          </Typography>

          <TimelineScroller>
            <PathTimeline steps={story.path} />
          </TimelineScroller>

          <Button component={RouterLink} to="/projects" variant="contained" size="large" endIcon={<ArrowForwardIcon />} sx={{ mt: 5 }}>
            {t('story.seeProjects')}
          </Button>

          {/* Random facts */}
          <Typography variant="h4" component="h2" sx={{ mt: 10, mb: 3 }}>{facts.title}</Typography>
          {/* Photo gallery of facts */}
          <Grid container spacing={2.5} alignItems="flex-start">
            {facts.gallery.map((g) => (
              <Grid key={g.image || g.text} size={{ xs: 12, sm: 6, md: 4 }}>
                <GalleryCard item={g} />
              </Grid>
            ))}
          </Grid>
      </Box>
    </Container>
  );
}
