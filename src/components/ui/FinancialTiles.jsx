import { MetricTile } from './SectionBlocks'

export function createFinancialTileTheme(name, theme) {
  return { name, ...theme }
}

export const financialTileThemes = {
  success: createFinancialTileTheme('success', { bg: '#ECFDF5', border: '1px solid #A7F3D0', labelColor: '#059669', valueColor: '#10B981' }),
  info: createFinancialTileTheme('info', { bg: '#EEF2FF', border: '1px solid #C7D2FE', labelColor: '#4F46E5', valueColor: '#6366F1' }),
  warning: createFinancialTileTheme('warning', { bg: '#FFF7ED', border: '1px solid #FED7AA', labelColor: '#C2410C', valueColor: '#EA580C' }),
  neutral: createFinancialTileTheme('neutral', { bg: '#F1F5F9', border: '1px solid #E2E8F0', labelColor: '#64748B', valueColor: '#0F172A' }),
  gold: createFinancialTileTheme('gold', { bg: '#FFFBEB', border: '1px solid #FDE68A', labelColor: '#B45309', valueColor: '#D97706' }),
}

export function FinancialStatTile({
  label,
  value,
  theme = 'neutral',
  style,
  ...overrides
}) {
  const resolved = typeof theme === 'string' ? (financialTileThemes[theme] || financialTileThemes.neutral) : theme

  return (
    <MetricTile
      label={label}
      value={value}
      bg={resolved.bg}
      border={resolved.border}
      labelColor={resolved.labelColor}
      valueColor={resolved.valueColor}
      style={style}
      {...overrides}
    />
  )
}
