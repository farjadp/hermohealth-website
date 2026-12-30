import type { Lang } from "@/content/types";

// English is shown with the flag of the United Kingdom.
const art: Record<Lang, React.ReactNode> = {
  en: (
    <>
      <path fill="#012169" d="M0 0h30v20H0z" />
      <path stroke="#fff" strokeWidth="4" d="m0 0 30 20M30 0 0 20" />
      <path stroke="#c8102e" strokeWidth="1.5" d="m0 0 30 20M30 0 0 20" />
      <path stroke="#fff" strokeWidth="6.6" d="M15 0v20M0 10h30" />
      <path stroke="#c8102e" strokeWidth="4" d="M15 0v20M0 10h30" />
    </>
  ),
  fi: (
    <>
      <path fill="#fff" d="M0 0h30v20H0z" />
      <path fill="#002f6c" d="M8.3 0h5v20h-5zM0 7.3h30v5.4H0z" />
    </>
  ),
  sv: (
    <>
      <path fill="#006aa7" d="M0 0h30v20H0z" />
      <path fill="#fecc02" d="M9.4 0h3.8v20H9.4zM0 8h30v4H0z" />
    </>
  ),
  de: (
    <>
      <path d="M0 0h30v6.7H0z" />
      <path fill="#d00" d="M0 6.7h30v6.6H0z" />
      <path fill="#ffce00" d="M0 13.3h30V20H0z" />
    </>
  ),
};

export function Flag({ lang }: { lang: Lang }) {
  return <svg className="flag" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true">{art[lang]}</svg>;
}
