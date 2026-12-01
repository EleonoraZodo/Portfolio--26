import { Box, ButtonBase, Typography } from '@mui/material';
import RichText from './RichText';
import { useLang } from '../i18n';

/**
 * Overview timeline of a project's phases.
 * Horizontal on desktop, vertical on mobile. Clicking a phase scrolls to its section;
 * `active` highlights the phase currently being read.
 */
export default function ProjectTimeline({ steps, active, onSelect }) {
  const { t } = useLang();
  return (
    <Box
      component="ol"
      aria-label={t('detail.timelineAria')}
      sx={{
        listStyle: 'none',
        m: 0,
        p: 0,
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: `repeat(${steps.length}, 1fr)` },
        gap: { xs: 0, md: 2 },
      }}
    >
      {steps.map((s, i) => {
        const isActive = i === active;
        const last = i === steps.length - 1;
        return (
          <Box component="li" key={s.title} sx={{ position: 'relative' }}>
            {/* connector line */}
            {!last && (
              <Box
                aria-hidden
                sx={{
                  position: 'absolute',
                  bgcolor: 'primary.main',
                  // desktop: horizontal line from this dot to the next
                  top: { xs: 44, md: 21 },
                  left: { xs: 21, md: 'calc(50% + 26px)' },
                  width: { xs: 2, md: 'calc(100% - 52px + 16px)' },
                  height: { xs: 'calc(100% - 44px)', md: 2 },
                }}
              />
            )}
            <ButtonBase
              onClick={() => onSelect(i)}
              aria-current={isActive ? 'step' : undefined}
              sx={{
                width: '100%',
                borderRadius: 3,
                p: 1,
                display: 'flex',
                flexDirection: { xs: 'row', md: 'column' },
                alignItems: { xs: 'flex-start', md: 'center' },
                justifyContent: 'flex-start',
                textAlign: { xs: 'left', md: 'center' },
                gap: { xs: 2, md: 1.5 },
                '&:hover .tl-dot': { transform: 'scale(1.1)' },
                '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main' },
              }}
            >
              <Box
                className="tl-dot"
                sx={{
                  width: 44,
                  height: 44,
                  flexShrink: 0,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 700,
                  border: '2px solid',
                  // Every dot looks the same
                  borderColor: 'primary.main',
                  bgcolor: 'primary.main',
                  color: '#fff',
                  transition: 'all .25s',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                {i + 1}
              </Box>
              <Typography sx={{ fontWeight: 600, color: 'text.primary', pt: { xs: 1.25, md: 0 } }}>{s.title}</Typography>
            </ButtonBase>
            {/* Summary sits outside the button so it can hold links */}
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textAlign: { xs: 'left', md: 'center' }, pl: { xs: '68px', md: 1 }, pr: 1, mt: { xs: -0.5, md: 0 }, pb: { xs: 3, md: 1 } }}
            >
              <RichText text={s.short} />
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}
