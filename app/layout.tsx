import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { SITE } from "./site";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "BA Sales: attendance, sales and stock for retail mart teams",
    template: "%s | BA Sales",
  },
  description:
    "BA Sales is a mobile app for BA team members working in retail marts. Mark GPS attendance, enter daily sales, report low stock, raise complaints and request leave in one app.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <header className="site-header">
          <div className="wrap header-row">
            <Link href="/" className="brand" aria-label="BA Sales home">
              <Image
                src="/ba_logo.png"
                alt=""
                width={56}
                height={56}
                priority
              />
              <span>{SITE.appName}</span>
            </Link>
            <nav aria-label="Main">
              <Link href="/#features">Features</Link>
              <Link href="/#data">Your data</Link>
              <Link href="/privacy">Privacy policy</Link>
              <Link href="/delete-account">Delete account</Link>
            </nav>
          </div>
        </header>

        {children}

        <footer className="site-footer">
          <div className="wrap footer-row">
            <p>
              © {SITE.copyrightYear} {SITE.companyName}. {SITE.appName} is for
              BA team members working in retail marts.
            </p>
            <p>
              <Link href="/privacy">Privacy policy</Link>
            </p>
            {/* <p>
              <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
              {" "}
              <span className="muted">Package {SITE.packageName}</span>
            </p> */}
          </div>
        </footer>
      </body>
    </html>
  );
}
