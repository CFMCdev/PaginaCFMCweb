"use client";

import { useState, type CSSProperties } from "react";

type TechKey =
  | "python"
  | "tina"
  | "github"
  | "node"
  | "tailwind"
  | "typescript"
  | "html"
  | "css"
  | "react"
  | "nextjs"
  | "cloudflare"
  | "javascript"
  | "flutter"
  | "android"
  | "kotlin"
  | "swift"
  | "docker"
  | "postgres"
  | "firebase"
  | "git"
  | "vue"
  | "angular"
  | "vite"
  | "astro"
  | "figma"
  | "graphql"
  | "aws"
  | "linux"
  | "java"
  | "go"
  | "cfmc";

type RainDrop = {
  id: number;
  tech: TechKey;
  left: string;
  size: number;
  fallDuration: number;
  swayDuration: number;
  delay: number;
  swayPx: number;
  rotDeg: number;
  opacity: number;
};

// 30 tecnologías distribuidas de forma determinista (sin Math.random en render)
// para lograr un efecto fluido tipo sakura/nieve, sin recuadro de fondo y bien visible.
const RAIN_DROPS: RainDrop[] = [
  { id: 1, tech: "python", left: "3%", size: 38, fallDuration: 18, swayDuration: 5.2, delay: -2, swayPx: 24, rotDeg: 14, opacity: 0.54 },
  { id: 2, tech: "flutter", left: "6%", size: 35, fallDuration: 23, swayDuration: 6.1, delay: -15, swayPx: 26, rotDeg: 12, opacity: 0.48 },
  { id: 3, tech: "tailwind", left: "10%", size: 38, fallDuration: 20, swayDuration: 5.7, delay: -9, swayPx: 22, rotDeg: 11, opacity: 0.52 },
  { id: 4, tech: "typescript", left: "13%", size: 34, fallDuration: 16, swayDuration: 4.9, delay: -5, swayPx: 18, rotDeg: 13, opacity: 0.5 },
  { id: 5, tech: "github", left: "16%", size: 36, fallDuration: 24, swayDuration: 6.4, delay: -19, swayPx: 25, rotDeg: 15, opacity: 0.48 },
  { id: 6, tech: "docker", left: "20%", size: 38, fallDuration: 19, swayDuration: 5.5, delay: -11, swayPx: 20, rotDeg: 10, opacity: 0.52 },
  { id: 7, tech: "node", left: "23%", size: 38, fallDuration: 22, swayDuration: 6.0, delay: -3, swayPx: 23, rotDeg: 12, opacity: 0.54 },
  { id: 8, tech: "tina", left: "26%", size: 38, fallDuration: 17, swayDuration: 5.0, delay: -13, swayPx: 27, rotDeg: 16, opacity: 0.52 },
  { id: 9, tech: "android", left: "30%", size: 36, fallDuration: 21, swayDuration: 5.8, delay: -7, swayPx: 21, rotDeg: 14, opacity: 0.52 },
  { id: 10, tech: "html", left: "33%", size: 35, fallDuration: 18, swayDuration: 4.8, delay: -16, swayPx: 19, rotDeg: 11, opacity: 0.5 },
  { id: 11, tech: "css", left: "36%", size: 35, fallDuration: 25, swayDuration: 6.5, delay: -4, swayPx: 24, rotDeg: 13, opacity: 0.5 },
  { id: 12, tech: "react", left: "40%", size: 40, fallDuration: 19, swayDuration: 5.4, delay: -12, swayPx: 26, rotDeg: 18, opacity: 0.56 },
  { id: 13, tech: "firebase", left: "43%", size: 36, fallDuration: 23, swayDuration: 6.2, delay: -20, swayPx: 22, rotDeg: 12, opacity: 0.52 },
  { id: 14, tech: "nextjs", left: "46%", size: 35, fallDuration: 21, swayDuration: 5.9, delay: -6, swayPx: 20, rotDeg: 10, opacity: 0.48 },
  { id: 15, tech: "postgres", left: "50%", size: 36, fallDuration: 17, swayDuration: 5.1, delay: -14, swayPx: 25, rotDeg: 14, opacity: 0.52 },
  { id: 16, tech: "cloudflare", left: "53%", size: 38, fallDuration: 20, swayDuration: 5.6, delay: -1, swayPx: 24, rotDeg: 11, opacity: 0.54 },
  { id: 17, tech: "javascript", left: "56%", size: 34, fallDuration: 24, swayDuration: 6.3, delay: -17, swayPx: 19, rotDeg: 13, opacity: 0.52 },
  { id: 18, tech: "kotlin", left: "60%", size: 35, fallDuration: 18, swayDuration: 5.3, delay: -8, swayPx: 22, rotDeg: 15, opacity: 0.5 },
  { id: 19, tech: "swift", left: "63%", size: 35, fallDuration: 22, swayDuration: 6.0, delay: -21, swayPx: 26, rotDeg: 14, opacity: 0.52 },
  { id: 20, tech: "vue", left: "66%", size: 36, fallDuration: 19, swayDuration: 5.2, delay: -10, swayPx: 21, rotDeg: 12, opacity: 0.52 },
  { id: 21, tech: "figma", left: "70%", size: 36, fallDuration: 25, swayDuration: 6.6, delay: -3, swayPx: 23, rotDeg: 16, opacity: 0.5 },
  { id: 22, tech: "git", left: "73%", size: 35, fallDuration: 17, swayDuration: 4.9, delay: -15, swayPx: 20, rotDeg: 12, opacity: 0.5 },
  { id: 23, tech: "aws", left: "76%", size: 38, fallDuration: 21, swayDuration: 5.8, delay: -6, swayPx: 25, rotDeg: 11, opacity: 0.52 },
  { id: 24, tech: "vite", left: "80%", size: 36, fallDuration: 23, swayDuration: 6.1, delay: -18, swayPx: 22, rotDeg: 14, opacity: 0.52 },
  { id: 25, tech: "graphql", left: "83%", size: 36, fallDuration: 18, swayDuration: 5.4, delay: -11, swayPx: 24, rotDeg: 15, opacity: 0.52 },
  { id: 26, tech: "angular", left: "86%", size: 35, fallDuration: 24, swayDuration: 6.4, delay: -2, swayPx: 20, rotDeg: 13, opacity: 0.5 },
  { id: 27, tech: "astro", left: "89%", size: 36, fallDuration: 20, swayDuration: 5.7, delay: -14, swayPx: 23, rotDeg: 12, opacity: 0.5 },
  { id: 28, tech: "java", left: "92%", size: 36, fallDuration: 22, swayDuration: 6.0, delay: -8, swayPx: 19, rotDeg: 14, opacity: 0.5 },
  { id: 29, tech: "go", left: "95%", size: 38, fallDuration: 19, swayDuration: 5.3, delay: -16, swayPx: 21, rotDeg: 11, opacity: 0.52 },
  { id: 30, tech: "linux", left: "48%", size: 36, fallDuration: 26, swayDuration: 6.7, delay: -23, swayPx: 24, rotDeg: 13, opacity: 0.48 },
  { id: 31, tech: "cfmc", left: "15%", size: 40, fallDuration: 20, swayDuration: 5.6, delay: -4, swayPx: 22, rotDeg: 12, opacity: 0.54 },
  { id: 32, tech: "cfmc", left: "38%", size: 38, fallDuration: 24, swayDuration: 6.2, delay: -13, swayPx: 25, rotDeg: 14, opacity: 0.52 },
  { id: 33, tech: "cfmc", left: "68%", size: 40, fallDuration: 19, swayDuration: 5.4, delay: -7, swayPx: 23, rotDeg: 11, opacity: 0.54 },
  { id: 34, tech: "cfmc", left: "87%", size: 38, fallDuration: 22, swayDuration: 5.9, delay: -19, swayPx: 20, rotDeg: 13, opacity: 0.52 },
];

function TechLogo({
  tech,
  size,
  brandLogoSrc,
}: {
  tech: TechKey;
  size: number;
  brandLogoSrc: string;
}) {
  switch (tech) {
    case "cfmc":
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={brandLogoSrc}
          alt=""
          width={size}
          height={size}
          style={{ width: size, height: size }}
          className="rounded-full object-cover ring-1 ring-emerald-400/35"
        />
      );
    case "python":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M11.9 2C8.6 2 8.8 3.4 8.8 3.4V5.6H12.1V6.3H7.4C7.4 6.3 5 6 5 9.5C5 13 7.1 12.9 7.1 12.9H8.4V11.2C8.4 11.2 8.3 9.1 10.5 9.1H14.1C14.1 9.1 16.1 9.1 16.1 7.1V3.8C16.1 3.8 16.4 2 11.9 2ZM10.2 3.1C10.6 3.1 10.9 3.4 10.9 3.8C10.9 4.2 10.6 4.5 10.2 4.5C9.8 4.5 9.5 4.2 9.5 3.8C9.5 3.4 9.8 3.1 10.2 3.1Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22C15.4 22 15.2 20.6 15.2 20.6V18.4H11.9V17.7H16.6C16.6 17.7 19 18 19 14.5C19 11 16.9 11.1 16.9 11.1H15.6V12.8C15.6 12.8 15.7 14.9 13.5 14.9H9.9C9.9 14.9 7.9 14.9 7.9 16.9V20.2C7.9 20.2 7.6 22 12.1 22ZM13.8 20.9C13.4 20.9 13.1 20.6 13.1 20.2C13.1 19.8 13.4 19.5 13.8 19.5C14.2 19.5 14.5 19.8 14.5 20.2C14.5 20.6 14.2 20.9 13.8 20.9Z"
            fill="#EAB308"
          />
        </svg>
      );

    case "tina":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M14.6 3.2L15.9 2L16.5 4.2L18.6 3.8L17.4 5.7C18.2 6.3 18.6 7.2 18.4 8.2C18.2 9.1 17.4 9.7 16.5 9.9L15.8 13.2C15.5 14.8 16.3 16.1 16.3 17.8V21.5H14.1V17.6H10.5V21.5H8.3V16.6C6.9 16.1 6 14.7 6 13.1C6 11.6 6.8 10.6 8.3 10.3L12.7 9.6L13.6 5.5C13.8 4.6 14.1 3.7 14.6 3.2Z"
            fill="#EC4815"
          />
          <circle cx="15.8" cy="7.2" r="0.9" fill="#FFFFFF" />
        </svg>
      );

    case "github":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.26C2 16.8 4.87 20.65 8.84 22.01C9.34 22.1 9.52 21.79 9.52 21.52C9.52 21.28 9.51 20.49 9.51 19.65C7 20.12 6.35 19.03 6.15 18.45C6.04 18.16 5.55 17.27 5.12 17.03C4.77 16.84 4.27 16.37 5.11 16.36C5.9 16.35 6.46 17.1 6.65 17.41C7.55 18.96 8.99 18.52 9.56 18.25C9.65 17.59 9.91 17.14 10.2 16.88C7.98 16.62 5.66 15.74 5.66 11.83C5.66 10.72 6.05 9.8 6.69 9.09C6.59 8.83 6.24 7.79 6.79 6.39C6.79 6.39 7.63 6.12 9.54 7.44C10.34 7.21 11.19 7.1 12.04 7.1C12.89 7.1 13.74 7.21 14.54 7.44C16.45 6.11 17.29 6.39 17.29 6.39C17.84 7.79 17.49 8.83 17.39 9.09C18.03 9.8 18.42 10.71 18.42 11.83C18.42 15.75 16.09 16.62 13.86 16.88C14.23 17.2 14.55 17.82 14.55 18.78C14.55 20.16 14.54 21.26 14.54 21.52C14.54 21.79 14.72 22.11 15.23 22.01C19.19 20.65 22 16.79 22 12.26C22 6.58 17.52 2 12 2Z"
            fill="#475569"
            stroke="#FFFFFF"
            strokeWidth="0.6"
          />
        </svg>
      );

    case "node":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 2.2L20.5 7.1V16.9L12 21.8L3.5 16.9V7.1L12 2.2Z"
            fill="#16A34A"
          />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.4"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "tailwind":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 6C9.33 6 7.67 7.33 7 10C8 8.67 9.17 8.17 10.5 8.5C11.26 8.69 11.8 9.24 12.4 9.85C13.38 10.85 14.51 12 17 12C19.67 12 21.33 10.67 22 8C21 9.33 19.83 9.83 18.5 9.5C17.74 9.31 17.2 8.76 16.6 8.15C15.62 7.15 14.49 6 12 6ZM7 12C4.33 12 2.67 13.33 2 16C3 14.67 4.17 14.17 5.5 14.5C6.26 14.69 6.8 15.24 7.4 15.85C8.38 16.85 9.51 18 12 18C14.67 18 16.33 16.67 17 14C16 15.33 14.83 15.83 13.5 15.5C12.74 15.31 12.2 14.76 11.6 14.15C10.62 13.15 9.49 12 7 12Z"
            fill="#06B6D4"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
          <text
            x="12.5"
            y="16.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            TS
          </text>
        </svg>
      );

    case "html":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3.5 3L5.1 19.6L12 21.5L18.9 19.6L20.5 3H3.5Z" fill="#E34F26" />
          <path
            d="M16.7 8.4H9.4L9.7 11.1H16.4L15.8 17.1L12 18.2L8.2 17.1L7.9 14.1H10.1L10.3 15.5L12 16L13.7 15.5L13.9 13.2H7.7L7.1 6.3H16.9L16.7 8.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "css":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3.5 3L5.1 19.6L12 21.5L18.9 19.6L20.5 3H3.5Z" fill="#1572B6" />
          <path
            d="M7.2 6.5H16.8L16.1 17.1L12 18.2L8.1 17.1L7.8 14.2H10L10.2 15.5L12 16L13.8 15.5L14.1 12.6H9.5L9.3 10.6H14.3L14.5 8.5H7.4L7.2 6.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "react":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0EA5E9" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0EA5E9" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0EA5E9" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );

    case "nextjs":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="9.2" fill="#334155" stroke="#E2E8F0" strokeWidth="0.9" />
          <path
            d="M8.5 16.2V8.2L15.9 17.6M15.4 8.2V13.2"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "cloudflare":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M17.8 16.8H7.1C5.1 16.8 3.5 15.2 3.5 13.3C3.5 11.5 4.8 10 6.6 9.8C7.2 7.5 9.3 6 11.8 6C14.7 6 17 8.1 17.3 10.9C19.2 11.1 20.5 12.5 20.5 14.1C20.5 15.6 19.3 16.8 17.8 16.8Z"
            fill="#F38020"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#FACC15" />
          <text
            x="12.5"
            y="16.5"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "flutter":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M13.5 2.5L4.5 11.5L7.3 14.3L19.1 2.5H13.5Z" fill="#47C5FB" />
          <path d="M13.5 11.1L8.7 15.9L13.5 20.7H19.1L14.3 15.9L19.1 11.1H13.5Z" fill="#00569E" />
          <path d="M8.7 15.9L11.5 13.1L14.3 15.9L11.5 18.7L8.7 15.9Z" fill="#00B5F8" />
        </svg>
      );

    case "android":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M17.2 15.8H6.8C6.8 11.8 9.1 8.8 12 8.8C14.9 8.8 17.2 11.8 17.2 15.8Z"
            fill="#3DDC84"
          />
          <path d="M8.7 9.6L7.2 7.1M15.3 9.6L16.8 7.1" stroke="#3DDC84" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="9.9" cy="12.8" r="0.95" fill="#FFFFFF" />
          <circle cx="14.1" cy="12.8" r="0.95" fill="#FFFFFF" />
        </svg>
      );

    case "kotlin":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 3H21L12 12L21 21H3V3Z" fill="#7F52FF" />
          <path d="M3 21L12 12L21 21H3Z" fill="#C711E1" />
          <path d="M3 3H12L3 12V3Z" fill="#0095D5" />
        </svg>
      );

    case "swift":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#F05138" />
          <path
            d="M15.4 6.6C17.8 9.2 17.8 12.8 16.8 14.9C17.6 15.8 18 16.9 17.8 17.8C16.7 16.6 15.4 16.7 14.3 17.1C11.6 18.2 7.6 16.9 5.9 13.7C8.2 15.1 10.6 15.1 12.3 14.1C10.1 12.5 8.2 10.2 7.2 8.2C9.1 9.8 11.1 11 12.7 11.7C11.4 10 10.3 8.1 9.8 6.8C11.6 8.5 13.5 9.9 15 10.8C15.8 9.4 15.8 7.9 15.4 6.6Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "docker":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="6.5" y="9.5" width="2.4" height="2.2" rx="0.3" fill="#2496ED" />
          <rect x="9.4" y="9.5" width="2.4" height="2.2" rx="0.3" fill="#2496ED" />
          <rect x="12.3" y="9.5" width="2.4" height="2.2" rx="0.3" fill="#2496ED" />
          <rect x="9.4" y="6.8" width="2.4" height="2.2" rx="0.3" fill="#2496ED" />
          <rect x="12.3" y="6.8" width="2.4" height="2.2" rx="0.3" fill="#2496ED" />
          <path
            d="M3.2 12.8H17.8C18.3 11.7 19.6 11.3 20.8 11.8C20.5 13.2 19.6 14 18.5 14.3C17.4 17.2 14.3 19 10.3 19C6.1 19 3.5 16.5 3.2 12.8Z"
            fill="#2496ED"
          />
        </svg>
      );

    case "postgres":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" fill="#336791" />
          <path
            d="M4.5 6.5V17.5C4.5 19.3 7.9 20.7 12 20.7C16.1 20.7 19.5 19.3 19.5 17.5V6.5"
            fill="#336791"
          />
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" fill="#60A5FA" fillOpacity="0.45" />
          <path d="M4.5 11.8C4.5 13.6 7.9 15 12 15C16.1 15 19.5 13.6 19.5 11.8" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.7" />
          <text
            x="12"
            y="18.6"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="5.4"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            SQL
          </text>
        </svg>
      );

    case "firebase":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M5.5 18.2L7.7 4.3C7.8 3.6 8.7 3.4 9.1 4L11.5 8.5L5.5 18.2Z" fill="#FFA000" />
          <path d="M5.5 18.2L14.9 9.1L16.9 6.9C17.3 6.5 18.1 6.7 18.2 7.3L19.5 18.2L12.6 21.8C12.2 22 11.8 22 11.4 21.8L5.5 18.2Z" fill="#FFCA28" />
          <path d="M5.5 18.2L11.5 8.5L14.9 9.1L5.5 18.2Z" fill="#F57C00" />
        </svg>
      );

    case "git":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect
            x="12"
            y="2.2"
            width="13.8"
            height="13.8"
            rx="2.2"
            transform="rotate(45 12 2.2)"
            fill="#F05032"
          />
          <circle cx="12" cy="8.5" r="1.5" fill="#FFFFFF" />
          <circle cx="12" cy="15.5" r="1.5" fill="#FFFFFF" />
          <circle cx="15.5" cy="12" r="1.5" fill="#FFFFFF" />
          <path d="M12 10V14M13 9.5L14.5 11" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );

    case "vue":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M2.5 4.5H7.2L12 12.8L16.8 4.5H21.5L12 21L2.5 4.5Z" fill="#41B883" />
          <path d="M7.2 4.5H10.1L12 7.8L13.9 4.5H16.8L12 12.8L7.2 4.5Z" fill="#35495E" />
        </svg>
      );

    case "angular":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2.5L20.3 5.5L19 16.8L12 21.2L5 16.8L3.7 5.5L12 2.5Z" fill="#DD0031" />
          <path d="M12 6.2L7.3 16.5H9.3L10.3 14.1H13.7L14.7 16.5H16.7L12 6.2ZM11 12.4L12 9.8L13 12.4H11Z" fill="#FFFFFF" />
        </svg>
      );

    case "vite":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M20.5 5.2L12.4 19.7C12.2 20.1 11.7 20.1 11.5 19.7L3.5 5.2C3.3 4.8 3.6 4.3 4.1 4.4L12 5.8L19.9 4.4C20.4 4.3 20.7 4.8 20.5 5.2Z" fill="#646CFF" />
          <path d="M14.7 3.2L9.8 11.6L12.7 11.1L11.5 16.8L16.5 8.5L13.4 9.1L14.7 3.2Z" fill="#FFCA28" />
        </svg>
      );

    case "astro":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M9.6 3.5H14.4L18.4 15.8C16.7 14.9 14.9 14.4 13.8 14.4L12 8.2L10.2 14.4C9.1 14.4 7.3 14.9 5.6 15.8L9.6 3.5Z" fill="#475569" />
          <path d="M9.2 16.5C10 18.8 12 20.4 14.2 19.8C13.3 19 13.2 17.8 13.8 16.6C12.3 17.4 10.6 17.3 9.2 16.5Z" fill="#FF5D01" />
        </svg>
      );

    case "figma":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M9 3H12V9H9C7.3 9 6 7.7 6 6C6 4.3 7.3 3 9 3Z" fill="#F24E1E" />
          <path d="M12 3H15C16.7 3 18 4.3 18 6C18 7.7 16.7 9 15 9H12V3Z" fill="#FF7262" />
          <path d="M9 9H12V15H9C7.3 15 6 13.7 6 12C6 10.3 7.3 9 9 9Z" fill="#A259FF" />
          <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
          <path d="M9 15H12V18C12 19.7 10.7 21 9 21C7.3 21 6 19.7 6 18C6 16.3 7.3 15 9 15Z" fill="#0ACF83" />
        </svg>
      );

    case "graphql":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <polygon points="12,3.5 19.4,7.8 19.4,16.2 12,20.5 4.6,16.2 4.6,7.8" stroke="#E10098" strokeWidth="1.5" />
          <polygon points="12,3.5 19.4,16.2 4.6,16.2" stroke="#E10098" strokeWidth="1.3" />
          <circle cx="12" cy="3.5" r="1.7" fill="#E10098" />
          <circle cx="19.4" cy="7.8" r="1.7" fill="#E10098" />
          <circle cx="19.4" cy="16.2" r="1.7" fill="#E10098" />
          <circle cx="12" cy="20.5" r="1.7" fill="#E10098" />
          <circle cx="4.6" cy="16.2" r="1.7" fill="#E10098" />
          <circle cx="4.6" cy="7.8" r="1.7" fill="#E10098" />
        </svg>
      );

    case "aws":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <text
            x="12"
            y="12.5"
            textAnchor="middle"
            fill="#475569"
            fontSize="7.8"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            AWS
          </text>
          <path
            d="M4.5 15.8C8.8 18.6 14.8 18.6 19.2 15.6"
            stroke="#FF9900"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M17.2 14.8L19.6 15.4L18.6 17.6"
            stroke="#FF9900"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "linux":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <ellipse cx="12" cy="13.5" rx="5.5" ry="6.5" fill="#334155" />
          <ellipse cx="12" cy="14.4" rx="3.4" ry="4.4" fill="#FFFFFF" />
          <circle cx="12" cy="7" r="3.5" fill="#334155" />
          <circle cx="10.7" cy="6.6" r="0.8" fill="#FFFFFF" />
          <circle cx="13.3" cy="6.6" r="0.8" fill="#FFFFFF" />
          <path d="M10.4 8.2L12 9.4L13.6 8.2H10.4Z" fill="#F59E0B" />
          <ellipse cx="9.2" cy="19.5" rx="2" ry="1.1" fill="#F59E0B" />
          <ellipse cx="14.8" cy="19.5" rx="2" ry="1.1" fill="#F59E0B" />
        </svg>
      );

    case "java":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M6.5 11H15.5V14.8C15.5 17 13.7 18.5 11 18.5C8.3 18.5 6.5 17 6.5 14.8V11Z" fill="#EA2D2E" />
          <path d="M15.5 12H17.2C18.3 12 19 12.7 19 13.7C19 14.7 18.3 15.4 17.2 15.4H15.5" stroke="#EA2D2E" strokeWidth="1.6" />
          <path d="M9.5 8.5C9.5 7.2 11 6.7 10.5 5.2M12.8 8.5C12.8 7.2 14.3 6.7 13.8 5.2" stroke="#5382A1" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M5.5 20.2H16.8" stroke="#5382A1" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case "go":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="2.5" y="5.5" width="19" height="13" rx="6.5" fill="#00ADD8" />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.2"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            GO
          </text>
        </svg>
      );
  }
}

export function TechRain({
  brandLogoSrc = "/uploads/cfmc-logo.jpg",
}: {
  brandLogoSrc?: string;
}) {
  const [enabled, setEnabled] = useState(true);

  return (
    <>
      {enabled ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
        >
          {RAIN_DROPS.map((drop) => {
            const fallStyle = {
              left: drop.left,
              top: 0,
              animationDuration: `${drop.fallDuration}s`,
              animationDelay: `${drop.delay}s`,
              "--rain-opacity": String(drop.opacity),
            } as CSSProperties;

            const swayStyle = {
              animationDuration: `${drop.swayDuration}s`,
              animationDelay: `${drop.delay}s`,
              "--rain-sway": `${drop.swayPx}px`,
              "--rain-rot": `${drop.rotDeg}deg`,
            } as CSSProperties;

            return (
              <div
                key={drop.id}
                className="tech-rain-drop absolute"
                style={fallStyle}
              >
                <div className="tech-rain-sway" style={swayStyle}>
                  <div className="drop-shadow-[0_2px_5px_rgba(2,44,34,0.12)]">
                    <TechLogo
                      tech={drop.tech}
                      size={drop.size}
                      brandLogoSrc={brandLogoSrc}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setEnabled((prev) => !prev)}
        title={
          enabled
            ? "Pausar lluvia de tecnologías"
            : "Activar lluvia de tecnologías"
        }
        aria-label={
          enabled
            ? "Pausar lluvia de tecnologías"
            : "Activar lluvia de tecnologías"
        }
        aria-pressed={enabled}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-emerald-950/15 bg-white/95 px-3.5 py-2 text-xs font-semibold text-emerald-900 shadow-lg shadow-emerald-950/15 backdrop-blur-md transition-all hover:border-emerald-400 hover:bg-emerald-50"
      >
        <span
          className={`h-2 w-2 rounded-full ${
            enabled ? "bg-emerald-500" : "bg-slate-400"
          }`}
        />
        <span className="hidden sm:inline">
          {enabled ? "Lluvia activa" : "Lluvia pausada"}
        </span>
      </button>
    </>
  );
}
