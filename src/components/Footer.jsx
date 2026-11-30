import { Box, Container, IconButton, Link, Stack, SvgIcon, Typography } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import { useLang } from '../i18n';

// Flickr's two-dot mark, drawn in the current text colour to match the other icons
function FlickrIcon(props) {
  return (
    <SvgIcon {...props}>
      <circle cx="6.5" cy="12" r="4.5" />
      <circle cx="17.5" cy="12" r="4.5" />
    </SvgIcon>
  );
}

export default function Footer() {
  const { t, c } = useLang();
  const { profile } = c;
  return (
    <Box component="footer" sx={{ borderTop: '1px solid rgba(0,0,0,0.06)', py: 5, mt: 10 }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }} justifyContent="space-between">
          <Box>
            <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>{t('footer.connect')}</Typography>
            <Stack direction="row" spacing={0.5} sx={{ ml: -1, my: 0.5 }}>
              <IconButton href={`mailto:${profile.email}`} aria-label={t('footer.email')}>
                <EmailOutlinedIcon />
              </IconButton>
              <IconButton href={profile.linkedin} target="_blank" rel="noopener" aria-label={t('footer.linkedin')}>
                <LinkedInIcon />
              </IconButton>
              <IconButton href={profile.flickr} target="_blank" rel="noopener" aria-label={t('footer.flickr')}>
                <FlickrIcon />
              </IconButton>
            </Stack>
            <Link href={`mailto:${profile.email}`} color="text.secondary" underline="hover">
              {profile.email}
            </Link>
          </Box>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} {profile.name}. {t('footer.rights')}
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
