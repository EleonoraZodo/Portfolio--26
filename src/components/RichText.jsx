import { Box, Link } from '@mui/material';
import { visuallyHidden } from '@mui/utils';
import { useLang } from '../i18n';

/**
 * Renders **bold** key words, *italic* scale items and [link text](url) inside plain text.
 * Links open in a new tab and say so to screen readers.
 */
export default function RichText({ text }) {
  const { t } = useLang();
  return text.split(/(\*\*.+?\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const bold = part.match(/^\*\*(.+)\*\*$/);
    if (bold) return <Box key={i} component="strong" sx={{ color: 'text.primary', fontWeight: 600 }}>{bold[1]}</Box>;
    const italic = part.match(/^\*([^*]+)\*$/);
    if (italic) return <Box key={i} component="em">{italic[1]}</Box>;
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
