import Image from "next/image";
import Link from "next/link";

export default function Nav() {
  return (
    <nav
      style={{
        borderBottom: "1px solid var(--border)",
        background: "var(--bg)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        className="wrap"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 32px",
        }}
      >
        <Link href="/" aria-label="Barros Builds home" style={{ display: "flex", alignItems: "center" }}>
          <Image
            className="brand-full"
            src="/logo/bb-horizontal.svg"
            alt="Barros Builds"
            width={197}
            height={13}
            priority
          />
          <Image
            className="brand-mark"
            src="/logo/bb-symbol.svg"
            alt="Barros Builds"
            width={34}
            height={18}
            priority
          />
        </Link>

        <ul
          style={{
            display: "flex",
            gap: 24,
            listStyle: "none",
            fontFamily: "'DM Mono', monospace",
            fontSize: 11,
            color: "var(--muted)",
            letterSpacing: "0.04em",
          }}
        >
          <li>
            <Link href="/#projects" style={{ color: "var(--muted)" }}>projects</Link>
          </li>
          <li>
            <Link href="/#about" style={{ color: "var(--muted)" }}>about</Link>
          </li>
          <li>
            <Link href="/log" style={{ color: "var(--muted)" }}>learn ai</Link>
          </li>
        </ul>

        <a
          href="https://www.linkedin.com/in/andrebarros-data/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "var(--accent)",
            color: "var(--bg)",
            fontFamily: "'DM Mono', monospace",
            fontSize: 11,
            fontWeight: 500,
            padding: "7px 16px",
            borderRadius: 3,
            letterSpacing: "0.04em",
            boxShadow: "var(--shadow-glow)",
          }}
        >
          follow the build →
        </a>
      </div>
    </nav>
  );
}
