import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/lib/theme';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const { t } = useTranslation();
  const label = theme === 'dark' ? t('theme.toLight') : t('theme.toDark');
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} data-testid="button-theme-toggle"
      className="grid size-10 place-items-center rounded-full text-[var(--text)] transition-colors hover:bg-[var(--accent-surface)] hover:text-[var(--on-accent-surface)]">
      {theme === 'dark' ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  );
}
