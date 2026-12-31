import localFont from "next/font/local";
import { Icon } from "./Icon";
import { Controls, Contact } from "./Chrome";
import Image from "next/image";

import "./style.css";
import "./interactions.css";
import "./edition.css";
import "./engineering.css";
import { bio, origin } from "./data";
const display = localFont({
  src: "../node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-display",
  display: "swap",
});
const body = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-body",
  display: "swap",
});
export const metadata = {
  icons: { icon: "/gaurav-chauhan.svg" },
  metadataBase: new URL(origin),
  title: {
    default: bio.seo,
    template: "%s — Gaurav Chauhan",
  },
  description: bio.description,
  openGraph: {
    images: [
      {
        url: "/cover.png",
        alt: "Gaurav Chauhan — AI/ML engineering portfolio",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/cover.png"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      className={[display.variable, body.variable].join(" ")}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const d=document.documentElement;if(matchMedia('(prefers-reduced-motion:reduce)').matches||navigator.hardwareConcurrency<=2||navigator.connection?.saveData)d.setAttribute('data-still','');else if(location.pathname==='/'&&!location.hash&&!localStorage.getItem('gc-visited')){d.setAttribute('data-arrive','');localStorage.setItem('gc-visited','1')}}catch{}`,
          }}
        />
      </head>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          {/* Native document navigation keeps cross-page transitions intact. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="brand" href="/#top">
            <Image
              unoptimized
              src="/gaurav-chauhan.svg"
              alt=""
              width={44}
              height={44}
            />{" "}
            Gaurav Chauhan
            <svg
              className="trace"
              aria-hidden
              viewBox="0 0 111 111"
              fill="none"
              strokeWidth="16"
            >
              <path
                pathLength="1"
                stroke="currentColor"
                d="M56 22A24 24 0 1 0 59 39H35"
              />
              <path
                pathLength="1"
                stroke="#f55524"
                d="M102 59A25 25 0 1 0 102 90"
              />
            </svg>
          </a>
          <nav>
            {["About", "Work", "Experience", "Lab", "Contact"].map((x) => (
              <a key={x} href={"/#" + x.toLowerCase()}>
                {x}
              </a>
            ))}
          </nav>
          <Controls />
          <a className="resume" href="/gaurav-chauhan.pdf" download>
            Résumé <Icon name="download" />
          </a>
        </header>
        <main id="main">{children}</main>
        <Contact />
      </body>
    </html>
  );
}
