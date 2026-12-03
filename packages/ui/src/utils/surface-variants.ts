export const surfaceVariants = ['default', 'standard', 'text', 'outline', 'tonal'] as const
export type SurfaceVariant = (typeof surfaceVariants)[number]
