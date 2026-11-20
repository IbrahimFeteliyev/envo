import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function LinkedinIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM.22 8.02h4.56V23H.22V8.02Zm8.12 0h4.37v2.05h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 6.99V23h-4.55v-7.29c0-1.74-.03-3.98-2.43-3.98-2.43 0-2.8 1.9-2.8 3.86V23H8.34V8.02Z" />
    </svg>
  );
}

export function InstagramIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BehanceIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8.23 15.01H5.11v-3.06h3.26c1.1 0 1.72.6 1.72 1.53 0 1.02-.71 1.53-1.86 1.53Zm-.2-4.59H5.11V7.7h2.72c.96 0 1.5.48 1.5 1.33 0 .91-.6 1.39-1.3 1.39ZM0 4v16h8.58c2.89 0 4.81-1.46 4.81-4.08 0-1.71-.98-2.96-2.53-3.39 1.2-.5 1.98-1.6 1.98-3C12.83 5.2 11.02 4 8.43 4H0Zm15.5 1.4v1.5h6V5.4h-6Zm3.04 3.06c-3.14 0-5.04 2.17-5.04 5.36 0 3.24 1.86 5.24 5.14 5.24 2.43 0 4.15-1.12 4.79-3.23h-2.47c-.33.78-1.17 1.24-2.23 1.24-1.42 0-2.33-.94-2.43-2.48H24c.02-.27.03-.5.03-.75 0-3.17-1.92-5.38-5.49-5.38Zm-2.22 4.23c.17-1.37 1.03-2.18 2.24-2.18 1.27 0 2.06.83 2.2 2.18h-4.44Z" />
    </svg>
  );
}

export function GithubIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.97 3.22 9.18 7.69 10.67.56.1.77-.24.77-.54l-.02-2.09c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.33-2.64 5.28-5.15 5.56.4.35.76 1.04.76 2.1l-.01 3.11c0 .3.2.65.78.54A11.26 11.26 0 0 0 23.25 11.75C23.25 5.48 18.27.5 12 .5Z" />
    </svg>
  );
}

export const socialIcons = {
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
  behance: BehanceIcon,
  github: GithubIcon,
} as const;

export const socialLabels: Record<keyof typeof socialIcons, string> = {
  linkedin: "LinkedIn",
  instagram: "Instagram",
  behance: "Behance",
  github: "GitHub",
};
