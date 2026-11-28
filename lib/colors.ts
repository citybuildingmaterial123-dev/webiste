import type { CSSProperties } from "react";
import type { CategoryColor } from "@/types/catalog";

/**
 * Category colour themes.
 *  bold: fills, icons, hover shadows (decoration, not text)
 *  soft: backgrounds behind text
 *  ink:  text on the soft background (contrast 7:1 or better)
 */
export const CATEGORY_COLORS: Record<CategoryColor, { bold: string; soft: string; ink: string }> = {
  blue: { bold: "#3b82f6", soft: "#dbeafe", ink: "#1e3a8a" },
  yellow: { bold: "#facc15", soft: "#fef3c7", ink: "#713f12" },
  wood: { bold: "#e08a3c", soft: "#fde8d2", ink: "#7c2d12" },
  red: { bold: "#ef4444", soft: "#fee2e2", ink: "#7f1d1d" },
  teal: { bold: "#14b8a6", soft: "#ccfbf1", ink: "#134e4a" },
  green: { bold: "#22c55e", soft: "#dcfce7", ink: "#14532d" },
  violet: { bold: "#8b5cf6", soft: "#ede9fe", ink: "#4c1d95" },
  pink: { bold: "#ec4899", soft: "#fce7f3", ink: "#831843" },
  slate: { bold: "#94a3b8", soft: "#e2e8f0", ink: "#1e293b" },
};

/** CSS variables --cat, --cat-soft and --cat-ink for a category's colour. */
export function categoryStyle(color: CategoryColor = "slate"): CSSProperties {
  const theme = CATEGORY_COLORS[color] ?? CATEGORY_COLORS.slate;
  return { "--cat": theme.bold, "--cat-soft": theme.soft, "--cat-ink": theme.ink } as CSSProperties;
}
