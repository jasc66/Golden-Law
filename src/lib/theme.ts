import type { ThemeColors } from "@/content/types";

/**
 * Colores de la plantilla y validación de contraste WCAG 2.2 AA.
 * Los colores del cliente se definen en el perfil (theme.dark / theme.light) y
 * se mezclan con estos valores por defecto.
 */

type Token = keyof Required<ThemeColors>;
export type Palette = Record<Token, string>;

export const defaultTheme: { dark: Palette; light: Palette } = {
  dark: {
    bg: "#121316",
    surface: "#1a1b1f",
    surface2: "#22232a",
    fg: "#f2f1ee",
    fg2: "#a39f97",
    fg3: "#8a867f",
    accent: "#c9a86a",
    accentFg: "#121316",
    invertBg: "#f2f1ee",
    invertFg: "#121316",
    danger: "#ff8a7a",
    success: "#6fd3a0",
  },
  light: {
    bg: "#f4f2ed",
    surface: "#ffffff",
    surface2: "#ebe8e1",
    fg: "#16171a",
    fg2: "#4f4c47",
    fg3: "#67635c",
    accent: "#7f5d20",
    accentFg: "#ffffff",
    invertBg: "#16171a",
    invertFg: "#f4f2ed",
    danger: "#b3261e",
    success: "#1d6b45",
  },
};

const cssVar: Record<Token, string> = {
  bg: "--bg",
  surface: "--surface",
  surface2: "--surface-2",
  fg: "--fg",
  fg2: "--fg-2",
  fg3: "--fg-3",
  accent: "--accent",
  accentFg: "--accent-fg",
  invertBg: "--invert-bg",
  invertFg: "--invert-fg",
  danger: "--danger",
  success: "--success",
};

export function resolvePalette(mode: "dark" | "light", overrides: ThemeColors = {}): Palette {
  return { ...defaultTheme[mode], ...overrides };
}

/** "#abc", "#aabbcc" → [r, g, b] (0–255). Solo se aceptan colores hexadecimales opacos. */
export function parseHex(color: string): [number, number, number] {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim());
  if (!m) throw new Error(`Color no válido: «${color}». Use hexadecimal, por ejemplo #c9a86a.`);
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}

function luminance(color: string) {
  const [r, g, b] = parseHex(color).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Razón de contraste WCAG entre dos colores (1 a 21). */
export function contrastRatio(a: string, b: string) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

/** Pares de texto y fondo que usa la interfaz. Todos son texto normal: mínimo 4,5:1 (SC 1.4.3). */
const TEXT_PAIRS: [Token, Token][] = [
  ["fg", "bg"], ["fg", "surface"], ["fg", "surface2"],
  ["fg2", "bg"], ["fg2", "surface"],
  ["fg3", "bg"],
  ["accent", "bg"], ["accent", "surface2"],
  ["accentFg", "accent"],
  ["invertFg", "invertBg"],
  ["danger", "bg"], ["success", "bg"],
];

export type ContrastIssue = { mode: "dark" | "light"; text: Token; background: Token; ratio: number };

export function checkContrast(theme: { dark?: ThemeColors; light?: ThemeColors }, min = 4.5): ContrastIssue[] {
  const issues: ContrastIssue[] = [];
  for (const mode of ["dark", "light"] as const) {
    const p = resolvePalette(mode, theme[mode]);
    for (const [text, background] of TEXT_PAIRS) {
      const ratio = contrastRatio(p[text], p[background]);
      if (ratio < min) issues.push({ mode, text, background, ratio: Math.round(ratio * 100) / 100 });
    }
  }
  return issues;
}

/** Detiene la compilación si algún color del cliente no cumple AA. */
export function assertContrast(theme: { dark?: ThemeColors; light?: ThemeColors }) {
  const issues = checkContrast(theme);
  if (issues.length) {
    const lines = issues.map((i) => `  · tema ${i.mode === "dark" ? "oscuro" : "claro"}: ${i.text} sobre ${i.background} = ${i.ratio}:1 (mínimo 4,5:1)`);
    throw new Error(`Los colores del perfil no cumplen el contraste WCAG 2.2 AA:\n${lines.join("\n")}`);
  }
}

/** CSS con las variables del cliente. Solo incluye lo que cambia respecto a globals.css. */
export function themeCss(theme: { dark?: ThemeColors; light?: ThemeColors }) {
  const block = (selector: string, colors: ThemeColors = {}) => {
    const decl = (Object.entries(colors) as [Token, string][])
      .filter(([, v]) => v)
      .map(([k, v]) => {
        parseHex(v); // falla con un mensaje claro si el color no es hexadecimal
        return `${cssVar[k]}:${v}`;
      })
      .join(";");
    return decl ? `${selector}{${decl}}` : "";
  };
  // Selectores con más especificidad que los de globals.css, sin importar el orden de carga.
  return block('html:not([data-theme="light"])', theme.dark) + block('html[data-theme="light"]', theme.light);
}
