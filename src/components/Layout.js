import { useEffect } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import Icon from "./Icon.js";

const pages = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/timetable", label: "Timetable", icon: "timetable" },
  { href: "/teachers", label: "Teachers", icon: "people" },
  { href: "/notices", label: "Notices", icon: "notice" },
  { href: "/how-it-works", label: "How it works", icon: "route" },
];

/** The college masthead, the menu and the footer around every page. */
export default function Layout({ title, description, children }) {
  const { pathname } = useRouter();
  // Tells startWhenNeeded.js that the buttons work now.
  useEffect(() => { dispatchEvent(new Event("app-ready")); }, []);

  return (
    <>
      <Head>
        <title>{`${title} | ClassRescue, RSCOE`}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <header className="masthead">
        <div className="wrap">
          <Image src="/assets/jspm-logo.jpeg" alt="JSPM" width={67} height={64} loading="eager" />
          <p>
            <b>JSPM&apos;s Rajarshi Shahu College of Engineering</b>
            <span>Tathawade, Pune</span>
          </p>
          <Image src="/assets/rscoe-logo.png" alt="RSCOE" width={74} height={64} loading="eager" />
        </div>
      </header>

      <div className="bar">
        <div className="wrap">
          <Link className="brand" href="/" prefetch={false}>ClassRescue</Link>
          <nav aria-label="Pages">
            {pages.map(({ href, label, icon }) => (
              <Link key={href} href={href} prefetch={false} aria-current={pathname === href ? "page" : undefined}>
                <Icon name={icon} />
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <main>{children}</main>

      <footer className="footer">
        <div className="wrap">
          <p>
            <b>ClassRescue</b> for the Department of Computer Engineering. Made for AIgnite 2026, ACES.
          </p>
          <p>
            A student project, not an official college website. The teachers, rooms and timetable are the
            sample data given for the hackathon.
          </p>
        </div>
      </footer>
    </>
  );
}
