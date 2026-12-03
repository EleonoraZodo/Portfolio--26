import { useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Container,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Drawer,
  List,
  ListItemButton,
  ListSubheader,
  Divider,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import DownloadIcon from '@mui/icons-material/Download';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined';
import CheckIcon from '@mui/icons-material/Check';
import Flag from './Flag';
import { LANGS, useLang } from '../i18n';

function Logo({ name }) {
  return (
    <Box
      component={RouterLink}
      to="/"
      sx={{ display: 'flex', alignItems: 'center', gap: 1.25, color: 'text.primary', textDecoration: 'none' }}
    >
      <Box component="svg" viewBox="-9 -9 50 50" aria-hidden sx={{ width: 36, height: 36, flexShrink: 0, color: 'primary.main' }}>
        {/* eight sun rays around the moon */}
        <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="16" y1="-2.5" x2="16" y2="-6.5" transform={`rotate(${a} 16 16)`} />
          ))}
        </g>
        <circle cx="16" cy="16" r="16" fill="currentColor" />
        <path d="M20.5 8.8A8.5 8.5 0 1 0 23.2 20.5A6.5 6.5 0 1 1 20.5 8.8Z" fill="#fff" />
      </Box>
      <Typography sx={{ fontWeight: 600, fontSize: '1.05rem' }}>{name}</Typography>
    </Box>
  );
}

/** Globe button + menu listing each language in its own language (WCAG 3.1.2: each item carries its `lang`). */
function LanguageSwitcher() {
  const { lang, setLang, t } = useLang();
  const [anchor, setAnchor] = useState(null);
  const current = LANGS.find((l) => l.code === lang);
  return (
    <>
      <Button
        color="inherit"
        startIcon={<Flag code={current.code} width={20} />}
        endIcon={<KeyboardArrowDownIcon />}
        onClick={(e) => setAnchor(e.currentTarget)}
        aria-label={t('nav.languageButton', { lang: current.label })}
        aria-controls={anchor ? 'lang-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={anchor ? 'true' : undefined}
        sx={{ minWidth: 0 }}
      >
        {current.short}
      </Button>
      <Menu
        id="lang-menu"
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { mt: 1, minWidth: 180, border: '1px solid rgba(0,0,0,0.08)' } } }}
      >
        {LANGS.map((l) => (
          <MenuItem
            key={l.code}
            lang={l.code}
            selected={l.code === lang}
            aria-current={l.code === lang ? 'true' : undefined}
            onClick={() => { setLang(l.code); setAnchor(null); }}
          >
            <ListItemIcon><Flag code={l.code} /></ListItemIcon>
            <ListItemText primary={l.label} />
            {l.code === lang && <CheckIcon fontSize="small" color="primary" sx={{ ml: 2 }} />}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

export default function NavBar() {
  const { pathname } = useLocation();
  const { lang, setLang, t, c } = useLang();
  const { profile, cv } = c;
  const [cvAnchor, setCvAnchor] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isActive = (to) => pathname === to || pathname.startsWith(to + '/');
  const links = [
    { label: t('nav.about'), to: '/story' },
    { label: t('nav.projects'), to: '/projects' },
  ];

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ bgcolor: 'rgba(251,250,248,0.85)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(0,0,0,0.06)' }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 72 } }}>
          <Logo name={profile.name} />
          <Box sx={{ flexGrow: 1 }} />

          {/* Desktop */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, alignItems: 'center' }}>
            {links.map((l) => (
              <Button
                key={l.to}
                component={RouterLink}
                to={l.to}
                color={isActive(l.to) ? 'primary' : 'inherit'}
                variant={isActive(l.to) ? 'outlined' : 'text'}
              >
                {l.label}
              </Button>
            ))}
            <Button
              color="inherit"
              endIcon={<KeyboardArrowDownIcon />}
              onClick={(e) => setCvAnchor(e.currentTarget)}
              aria-controls={cvAnchor ? 'cv-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={cvAnchor ? 'true' : undefined}
            >
              {t('nav.cv')}
            </Button>
            <Menu
              id="cv-menu"
              anchorEl={cvAnchor}
              open={Boolean(cvAnchor)}
              onClose={() => setCvAnchor(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              slotProps={{ paper: { sx: { mt: 1, minWidth: 220, border: '1px solid rgba(0,0,0,0.08)' } } }}
            >
              <MenuItem component="a" href={cv.pdf} download={cv.pdfName} onClick={() => setCvAnchor(null)}>
                <ListItemIcon><DownloadIcon fontSize="small" /></ListItemIcon>
                <ListItemText primary={t('nav.cvDownload')} secondary={t('nav.pdf')} />
              </MenuItem>
              <MenuItem component="a" href={cv.pdf} target="_blank" rel="noopener" onClick={() => setCvAnchor(null)}>
                <ListItemIcon><OpenInNewIcon fontSize="small" /></ListItemIcon>
                <ListItemText primary={t('nav.openBrowser')} />
              </MenuItem>
              <Divider />
              <MenuItem component={RouterLink} to="/references" onClick={() => setCvAnchor(null)}>
                <ListItemIcon><RateReviewOutlinedIcon fontSize="small" /></ListItemIcon>
                <ListItemText primary={t('nav.references')} />
              </MenuItem>
            </Menu>
            <LanguageSwitcher />
          </Box>

          {/* Mobile / tablet */}
          <IconButton
            sx={{ display: { xs: 'inline-flex', md: 'none' } }}
            onClick={() => setDrawerOpen(true)}
            aria-label={t('nav.openMenu')}
          >
            <MenuIcon />
          </IconButton>
          <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
            <Box sx={{ width: 270 }} role="presentation" onClick={() => setDrawerOpen(false)}>
              <List>
                {links.map((l) => (
                  <ListItemButton key={l.to} component={RouterLink} to={l.to} selected={isActive(l.to)}>
                    <ListItemText primary={l.label} />
                  </ListItemButton>
                ))}
              </List>
              <Divider />
              <List subheader={<ListSubheader>{t('nav.cv')}</ListSubheader>}>
                <ListItemButton component="a" href={cv.pdf} download={cv.pdfName}>
                  <ListItemIcon><DownloadIcon fontSize="small" /></ListItemIcon>
                  <ListItemText primary={t('nav.cvDownloadPdf')} />
                </ListItemButton>
                <ListItemButton component="a" href={cv.pdf} target="_blank" rel="noopener">
                  <ListItemIcon><OpenInNewIcon fontSize="small" /></ListItemIcon>
                  <ListItemText primary={t('nav.openBrowser')} />
                </ListItemButton>
                <ListItemButton component={RouterLink} to="/references" selected={isActive('/references')}>
                  <ListItemIcon><RateReviewOutlinedIcon fontSize="small" /></ListItemIcon>
                  <ListItemText primary={t('nav.references')} />
                </ListItemButton>
              </List>
              <Divider />
              <List subheader={<ListSubheader>{t('nav.language')}</ListSubheader>}>
                {LANGS.map((l) => (
                  <ListItemButton
                    key={l.code}
                    lang={l.code}
                    selected={l.code === lang}
                    aria-current={l.code === lang ? 'true' : undefined}
                    onClick={() => setLang(l.code)}
                  >
                    <ListItemIcon><Flag code={l.code} /></ListItemIcon>
                    <ListItemText primary={l.label} />
                    {l.code === lang && <CheckIcon fontSize="small" color="primary" />}
                  </ListItemButton>
                ))}
              </List>
            </Box>
          </Drawer>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
