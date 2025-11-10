/**
 * Utility functions untuk mendapatkan classes berdasarkan theme
 */

export const getThemeClasses = (isDark) => {
  return {
    bg: isDark ? 'bg-dark-bg' : 'bg-light-bg',
    surface: isDark ? 'bg-dark-surface' : 'bg-light-surface',
    card: isDark ? 'bg-dark-card' : 'bg-light-card',
    border: isDark ? 'border-dark-border' : 'border-light-border',
    text: isDark ? 'text-dark-text' : 'text-light-text',
    textMuted: isDark ? 'text-dark-text-muted' : 'text-light-text-muted',
    textWhite: 'text-white',
  }
}

export const getCardClasses = (isDark) => {
  const classes = getThemeClasses(isDark)
  return `${classes.card} ${classes.border} border rounded-xl shadow-lg hover:border-purple-accent transition-all`
}

