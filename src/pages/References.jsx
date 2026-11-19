import { Container, Grid2 as Grid, Typography } from '@mui/material';
import ReferenceCard from '../components/ReferenceCard';
import { references } from '../data/content';

export default function References() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      <Typography variant="h2" component="h1" sx={{ mb: 2 }}>Reference letters</Typography>
      <Typography variant="h6" component="p" color="text.secondary" sx={{ fontWeight: 400, maxWidth: 720, mb: 6 }}>
        What people I have worked with say about me. Parts referring to the specific position each letter was written for are blurred.
      </Typography>
      <Grid container spacing={3}>
        {references.map((r) => (
          <Grid key={r.pdf} size={{ xs: 12, sm: 6, lg: 3 }}>
            <ReferenceCard reference={r} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
