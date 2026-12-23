import { Archivo, Geist_Mono, Instrument_Serif, Inter } from "next/font/google";

/**
 * Tipografías del sitio. next/font exige importaciones estáticas, por eso viven aquí y no en el perfil.
 * Para cambiarlas, reemplaza la importación y conserva el nombre de la variable CSS:
 *   --font-archivo  → titulares anchos (display)
 *   --font-instrument → frases destacadas en cursiva (serif)
 *   --font-inter    → texto corrido
 *   --font-geist-mono → etiquetas pequeñas
 */
const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const fontVariables = [display, serif, sans, mono].map((f) => f.variable).join(" ");
