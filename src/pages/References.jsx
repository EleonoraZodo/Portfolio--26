import { Container, Grid2 as Grid, Typography } from '@mui/material';
import ReferenceCard from '../components/ReferenceCard';
import { useLang } from '../i18n';

export default function References() {
  const { t, c } = useLang();
  const { references } = c;
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      <Typography variant="h2" component="h1" sx={{ mb: 2 }}>{t('refs.title')}</Typography>
      <Typography variant="h6" component="p" color="text.secondary" sx={{ fontWeight: 400, maxWidth: 720, mb: 6 }}>
        {t('refs.intro')}
      </Typography>
      <Grid container spacing={3}>
        {references.map((r) => (
          <Grid key={r.pdf} size={{ xs: 12, sm: 6, lg: 4 }}>
            <ReferenceCard reference={r} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
