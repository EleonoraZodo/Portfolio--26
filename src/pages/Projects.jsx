import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Paper, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import ProjectCard from '../components/ProjectCard';
import RichText from '../components/RichText';
import { useLang } from '../i18n';

export default function Projects() {
  const { t, c } = useLang();
  const { projects } = c;
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      <Typography variant="overline" color="primary">{t('projects.overline')}</Typography>
      <Typography variant="h2" component="h1" sx={{ mt: 1, mb: 2 }}>
        {t('projects.title')}
      </Typography>
      <Typography variant="h6" component="p" color="text.secondary" sx={{ fontWeight: 400, maxWidth: 720, mb: 6 }}>
        {t('projects.intro')}
      </Typography>
      <Stack spacing={5}>
        {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </Stack>

      <Typography variant="h4" component="h2" sx={{ mt: 8, mb: 3 }}>{t('projects.educationTitle')}</Typography>
      <Paper
        sx={{
          p: { xs: 3, md: 5 }, bgcolor: 'rgba(42,140,130,0.07)',
          display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, alignItems: { md: 'center' },
        }}
      >
        <SchoolOutlinedIcon color="primary" sx={{ fontSize: 40 }} />
        <Box sx={{ flex: 1 }}>
          <Typography variant="h5" component="h3">{t('projects.masterTitle')}</Typography>
          <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}><RichText text={t('projects.masterText')} /></Typography>
        </Box>
        <Button component={RouterLink} to="/university" variant="contained" endIcon={<ArrowForwardIcon />} sx={{ alignSelf: { xs: 'flex-start', md: 'center' } }}>
          {t('projects.masterButton')}
        </Button>
      </Paper>

      <Paper
        sx={{
          mt: 3, p: { xs: 3, md: 5 }, bgcolor: 'rgba(42,140,130,0.07)',
          display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, alignItems: { md: 'center' },
        }}
      >
        <SchoolOutlinedIcon color="primary" sx={{ fontSize: 40 }} />
        <Box sx={{ flex: 1 }}>
          <Typography variant="h5" component="h3">{t('projects.bachelorTitle')}</Typography>
          <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}><RichText text={t('projects.bachelorText')} /></Typography>
        </Box>
      </Paper>
    </Container>
  );
}
