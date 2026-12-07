import { Link as RouterLink } from 'react-router-dom';
import {
  Box, Button, Chip, Container, Grid2 as Grid, Paper, Stack, Typography,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import RichText from '../components/RichText';
import { useLang } from '../i18n';

function Meta({ label, children }) {
  return (
    <Box>
      <Typography variant="overline" color="primary" sx={{ lineHeight: 1.6 }}>{label}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>{children}</Typography>
    </Box>
  );
}

function UniProject({ p }) {
  const { t } = useLang();
  return (
    <Paper component="article" sx={{ p: { xs: 3, md: 5 }, border: '1px solid rgba(0,0,0,0.08)' }}>
      {/* Text on the left, picture on the right (stacked on phones) */}
      <Grid container spacing={{ xs: 0, md: 5 }} alignItems="center">
        <Grid size={{ xs: 12, md: p.image || p.images ? 7 : 12 }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'text.secondary', mb: 1.5 }}>
            <SchoolOutlinedIcon fontSize="small" />
            <Typography variant="body2">{p.university} · {p.course}</Typography>
          </Stack>
          <Typography variant="h4" component="h2">{p.title}</Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>{p.subtitle}</Typography>
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 3 }}>
            {p.tags.map((t) => <Chip key={t} label={t} size="small" variant="outlined" />)}
          </Stack>
          <Typography sx={{ mb: 3, maxWidth: 760, lineHeight: 1.7 }}><RichText text={p.brief} /></Typography>
        </Grid>
        {p.image && !p.images && (
          <Grid size={{ xs: 12, md: 5 }}>
            <Box component="img" src={p.image} alt={p.imageAlt} loading="lazy" sx={{ display: 'block', width: '100%', maxWidth: 491, height: 'auto', mb: 3 }} />
          </Grid>
        )}
        {/* Two or more pictures sit side by side */}
        {p.images && (
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack direction="row" spacing={1.5} sx={{ mb: 3, maxWidth: 491 }}>
              {p.images.map((img) => (
                <Box key={img.src} component="img" src={img.src} alt={img.alt} loading="lazy" sx={{ display: 'block', width: `${100 / p.images.length}%`, minWidth: 0, height: 'auto' }} />
              ))}
            </Stack>
          </Grid>
        )}
      </Grid>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 4 }}><Meta label={t('uni.role')}>{p.role}</Meta></Grid>
        <Grid size={{ xs: 12, md: 4 }}><Meta label={t('uni.method')}>{p.method}</Meta></Grid>
        <Grid size={{ xs: 12, md: 4 }}><Meta label={t('uni.output')}>{p.output}</Meta></Grid>
      </Grid>

      <Typography variant="overline" color="primary" sx={{ display: 'block', mb: 1.5 }}>{t('uni.how')}</Typography>
      <Box
        component="ol"
        sx={{
          listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2,
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
        }}
      >
        {p.steps.map((s, i) => (
          <Box component="li" key={s.title} sx={{ p: 2, borderRadius: 1, bgcolor: 'rgba(42,140,130,0.06)' }}>
            <Typography variant="caption" color="primary" sx={{ fontWeight: 700 }}>{i + 1}</Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>{s.title}</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.5 }}>{s.text}</Typography>
          </Box>
        ))}
      </Box>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, md: 6 }}><Meta label={t('uni.result')}>{p.result}</Meta></Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="overline" color="primary" sx={{ lineHeight: 1.6 }}>{t('uni.learnings')}</Typography>
          <Box component="ul" sx={{ m: 0, pl: 2.25, '& li': { color: 'text.secondary', typography: 'body2', lineHeight: 1.6, mb: 0.5 } }}>
            {p.learnings.map((l) => <li key={l}>{l}</li>)}
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
}

const ROWS = [
  ['uni.where', (p) => p.university.split(' — ')[0]],
  ['uni.course', (p) => p.course],
  ['uni.role', (p) => p.role],
  ['uni.method', (p) => p.method],
  ['uni.output', (p) => p.output],
  ['uni.focus', (p) => p.tags.join(' · ')],
];

function Comparison({ uniProjects }) {
  const { t } = useLang();
  return (
    <TableContainer component={Paper} sx={{ border: '1px solid rgba(0,0,0,0.08)', mb: 8 }}>
      <Table sx={{ minWidth: 720, '& td, & th': { verticalAlign: 'top', py: 2 } }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ width: 120 }} />
            {uniProjects.map((p) => (
              <TableCell key={p.title} sx={{ fontWeight: 700, fontSize: '1rem' }}>{p.title}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {ROWS.map(([label, get]) => (
            <TableRow key={label}>
              <TableCell component="th" scope="row">
                <Typography variant="overline" color="primary" sx={{ lineHeight: 1.4 }}>{t(label)}</Typography>
              </TableCell>
              {uniProjects.map((p) => (
                <TableCell key={p.title}>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>{get(p)}</Typography>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default function University() {
  const { t, c } = useLang();
  const { masterHci, uniProjects } = c;
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      <Button component={RouterLink} to="/projects" startIcon={<ArrowBackIcon />} sx={{ mb: 3, ml: -1 }}>
        {t('uni.back')}
      </Button>
      <Typography variant="h2" component="h1" sx={{ mb: 2 }}>{masterHci.title}</Typography>
      <Typography variant="h6" component="p" color="text.secondary" sx={{ fontWeight: 400, maxWidth: 720, mb: 5 }}>
        <RichText text={masterHci.intro} />
      </Typography>

      <Typography variant="h4" component="h2" sx={{ mb: 3 }}>{t('uni.glance')}</Typography>
      <Comparison uniProjects={uniProjects} />

      <Typography variant="h4" component="h2" sx={{ mb: 3 }}>{t('uni.projects')}</Typography>
      <Stack spacing={5}>
        {uniProjects.map((p) => <UniProject key={p.title} p={p} />)}
      </Stack>
    </Container>
  );
}
