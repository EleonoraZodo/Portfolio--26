import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Grid2 as Grid, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ProjectCard from '../components/ProjectCard';
import ReferenceCard from '../components/ReferenceCard';
import { useLang } from '../i18n';

// How many projects to preview on the landing page (first entries = most recent).
const RECENT_COUNT = 3;

export default function Home() {
  const { t, c } = useLang();
  const { profile, projects, references } = c;
  // Phrases in the tagline that must never break across lines
  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const keep = new RegExp(`(${profile.keepTogether.map(escape).join('|')})`);
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 12 } }}>
      <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
        <Grid size={{ xs: 12, md: 5 }}>
          <Box
            component="img"
            src={profile.landingPhoto}
            alt={t('home.photoAlt', { name: profile.name })}
            sx={{
              width: '100%',
              maxWidth: 400,
              aspectRatio: '1 / 1',
              objectFit: 'cover',
              borderRadius: '32px',
              boxShadow: '0 24px 48px rgba(15,40,80,0.18)',
              display: 'block',
              mx: 'auto',
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <Typography variant="h1" sx={{ fontSize: { xs: '3rem', md: '5rem' } }}>{profile.greeting}</Typography>
          <Typography variant="h3" component="p" sx={{ mt: 1 }}>
            {t('home.heres', { name: profile.nickname })}
          </Typography>
          <Typography variant="h5" component="p" color="text.secondary" sx={{ mt: 1.5, fontWeight: 400, lineHeight: 1.45, whiteSpace: 'pre-line' }}>
            {profile.tagline.split(keep).map((part, i) =>
              i % 2 === 1 ? (
                <Box key={i} component="span" sx={{ whiteSpace: 'nowrap' }}>{part}</Box>
              ) : (
                part
              )
            )}
          </Typography>

          <Box sx={{ mt: 5 }}>
            <Typography variant="h6" component="h2" sx={{ mb: 2 }}>{profile.offer.title}</Typography>
            <Box component="ul" sx={{ m: 0, pl: 3, '& li': { mb: 1.25, lineHeight: 1.6, typography: 'body1' }, '& li::marker': { color: 'primary.main' } }}>
              {profile.offer.items.map((item) => <li key={item}>{item}</li>)}
            </Box>
          </Box>
        </Grid>
      </Grid>

      {/* Recent projects preview */}
      <Box component="section" sx={{ mt: { xs: 10, md: 14 } }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2} sx={{ mb: 3 }}>
          {/* Small label styling, but still the section heading for screen readers */}
          <Typography variant="overline" component="h2" color="primary" sx={{ fontSize: { xs: '1rem', md: '1.15rem' }, lineHeight: 1.6 }}>{t('home.recentOverline')}</Typography>
          <Button component={RouterLink} to="/projects" endIcon={<ArrowForwardIcon />} sx={{ flexShrink: 0 }}>
            {t('home.allProjects')}
          </Button>
        </Stack>
        <Grid container spacing={3}>
          {projects.slice(0, RECENT_COUNT).map((p) => (
            <Grid key={p.slug} size={{ xs: 12, sm: 6, md: 4 }}>
              <ProjectCard project={p} variant="compact" />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* References preview */}
      <Box component="section" sx={{ mt: { xs: 10, md: 14 } }}>
        {/* Small label styling, but still the section heading for screen readers */}
        <Typography variant="overline" component="h2" color="primary" sx={{ display: 'block', mb: 3, fontSize: { xs: '1rem', md: '1.15rem' }, lineHeight: 1.6 }}>
          {t('home.refsOverline')}
        </Typography>
        <Grid container spacing={3}>
          {references.map((r) => (
            <Grid key={r.pdf} size={{ xs: 12, sm: 6, lg: 4 }}>
              <ReferenceCard reference={r} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}
