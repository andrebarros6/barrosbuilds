import { Archivo } from "next/font/google";
import Link from "next/link";
import { products, stats } from "@/lib/products";
import ConsigneeForm from "@/components/waybill/ConsigneeForm";
import LiveConsignment from "@/components/waybill/LiveConsignment";
import LandStamps from "@/components/waybill/LandStamps";
import "./waybill.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--f-archivo",
  display: "swap",
});

const isExternal = (url?: string) => Boolean(url && /^https?:\/\//.test(url));

const dockets = [
  {
    name: "Crafted",
    when: "Apr 2026",
    url: "https://crafted.barrosbuilds.com",
    problem: "Career changers get filtered out by applicant tracking systems before a person reads their CV.",
    built: "An AI engine that tailors the CV and cover letter to each job ad, in the words the screen looks for.",
    shipped: "Live, with 101 users: the most used of the ten.",
  },
  {
    name: "EMCA Configurator",
    when: "Oct 2026",
    url: "https://emca-configurator.barrosbuilds.com/#/visual",
    problem: "Choosing the backshell, caps, gaskets and dummy receptacles for a connector means looking up catalogue codes by hand.",
    built: "The catalogue turned into a data model and rules, behind a step-by-step wizard that exports the bill of materials.",
    shipped: "Live, for connector and harness engineers. A B2B tool, built from the factory side.",
  },
  {
    name: "Painel dos Recibos",
    when: "Feb 2026",
    url: "https://paineldosrecibos.barrosbuilds.com/",
    problem: "Portuguese independent workers track income and IRS retention in spreadsheets, if at all.",
    built: "A dashboard of income by month and by client, with the retention worked out for them.",
    shipped: "Live since February: the first of the ten.",
  },
];

function Box({
  n,
  label,
  span,
  id,
  children,
}: {
  n: number;
  label: string;
  span: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`wb-box ${span}`} id={id}>
      <div className="wb-rail" aria-hidden="true">
        <span className="wb-num">{n}</span>
        <span className="wb-lab">{label}</span>
      </div>
      <div className="wb-body">{children}</div>
    </div>
  );
}

export default function Home() {
  const live = products.filter((p) => p.status === "live").length;

  return (
    <main className={`wb ${archivo.variable}`}>
      <LandStamps />

      {/* Copy 1, white: sender, consignee, route */}
      <section className="wb-sheet wb-sheet--white" aria-label="Consignment note">
        <header className="wb-head">
          <Link href="/" className="wb-mark" aria-label="Barros Builds home">
            barros<span>builds</span>
          </Link>
          <span className="wb-doc">Consignment note</span>
          <nav className="wb-nav" aria-label="Sections">
            <a href="#dockets">Dockets</a>
            <a href="#manifest">Manifest</a>
            <a href="#record">Record</a>
            <Link href="/log">Learning Log</Link>
          </nav>
          <LiveConsignment />
          <a className="wb-jump" href="#consignee">Send a brief</a>
        </header>

        <Box n={1} label="Sender" span="span-7">
          <h1>I ship AI and data products. End to end.</h1>
          <p className="wb-lede">
            André Barros. I take a business problem to a live product people use: the data model, the AI, the
            interface and the launch. Built alone: {live === 10 ? "ten products" : `${live} products live`} in 2026
            {live < 10 ? ", the tenth shipping this month." : "."}
          </p>
        </Box>

        <Box n={2} label="Consignee: you" span="span-5" id="consignee">
          <h2 className="sr-only">Tell me what to build</h2>
          <ConsigneeForm />
        </Box>

        <Box n={3} label="Route" span="span-12">
          <div className="wb-sign">
            <ol className="wb-route" aria-label="How a product ships">
              <li>Problem</li>
              <li>Data model</li>
              <li>Build</li>
              <li>Live URL</li>
              <li>Real users</li>
            </ol>
            <span className="wb-stamp">
              {live}/10 shipped
              <small>2026 · February to December</small>
            </span>
          </div>
        </Box>
      </section>

      {/* Copy 2, canary: three dockets in depth */}
      <section className="wb-sheet wb-sheet--canary" id="dockets" aria-labelledby="dockets-h">
        <Box n={4} label="Goods in detail" span="span-12">
          <h2 id="dockets-h">Three shipments, problem to product.</h2>
          <div className="wb-dockets">
            {dockets.map((d) => (
              <article className="wb-docket" key={d.name}>
                <header>
                  <h3>{d.name}</h3>
                  <span className="wb-when">{d.when}</span>
                </header>
                <dl>
                  <dt>Problem</dt>
                  <dd>{d.problem}</dd>
                  <dt>Built</dt>
                  <dd>{d.built}</dd>
                  <dt>Shipped</dt>
                  <dd>{d.shipped}</dd>
                </dl>
                <footer>
                  <a href={d.url} target="_blank" rel="noopener noreferrer">
                    Open {d.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </footer>
              </article>
            ))}
          </div>
        </Box>
      </section>

      {/* Copy 3, pink: the manifest of all ten, then the carrier's record */}
      <section className="wb-sheet wb-sheet--pink" id="manifest" aria-labelledby="manifest-h">
        <Box n={5} label="Manifest" span="span-12">
          <h2 id="manifest-h">Every product shipped in 2026.</h2>
          <div className="wb-table-wrap">
            <table className="wb-manifest">
              <thead>
                <tr>
                  <th scope="col">Nº</th>
                  <th scope="col">Product</th>
                  <th scope="col">Contents</th>
                  <th scope="col">Dispatched</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => {
                  const shipped = p.status === "live";
                  return (
                    <tr key={p.id}>
                      <td className="wb-n">{String(p.id).padStart(2, "0")}</td>
                      <td className="wb-name">
                        {p.url ? (
                          <a
                            href={p.url}
                            target={isExternal(p.url) ? "_blank" : undefined}
                            rel={isExternal(p.url) ? "noopener noreferrer" : undefined}
                          >
                            {p.name}
                          </a>
                        ) : (
                          p.name
                        )}
                      </td>
                      <td data-label="Contents">{p.description.split(". ")[0].replace(/\.$/, "")}.</td>
                      <td className="wb-date" data-label="Dispatched">{p.month}</td>
                      <td data-label="Status">
                        <span className={`wb-stamp wb-land${shipped ? "" : " wb-stamp--transit"}`}>
                          {shipped ? "Shipped" : "In transit"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Box>
      </section>

      <section className="wb-sheet wb-sheet--white" id="record" aria-labelledby="record-h">
        <Box n={6} label="Carrier's record" span="span-12">
          <h2 id="record-h">Before the products: eight years on a factory floor.</h2>
          <dl className="wb-record">
            <div>
              <dt>TE Connectivity</dt>
              <dd>
                First to bring Power BI to the production lines. <strong>70% faster changeovers</strong>,{" "}
                <strong>40% more output</strong>, <strong>80% fewer defects</strong>.
              </dd>
            </div>
            <div>
              <dt>2026 in public</dt>
              <dd>
                Ten products in 2026, each built and documented on{" "}
                <a href="https://www.linkedin.com/in/andrebarros-data/" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                . <strong>{stats.users} people</strong> use them so far.
              </dd>
            </div>
            <div>
              <dt>What carries over</dt>
              <dd>
                Start from the data and the real workflow, ship something people can open, then measure it. The{" "}
                <Link href="/log">Learning Log</Link> shows the method, one exercise a week.
              </dd>
            </div>
          </dl>
        </Box>

        <Box n={7} label="Received by" span="span-12">
          <div className="wb-sign">
            <div>
              <h2>Your product could be number eleven.</h2>
              <p className="wb-lede">Fill in box 2 with what should exist. A first reply comes from André, not a sales team.</p>
            </div>
            <a className="wb-btn" href="#consignee" style={{ color: "var(--paper)", textDecoration: "none" }}>
              Fill in box 2
            </a>
          </div>
        </Box>
      </section>

      <footer className="wb-foot">
        <span>Barros Builds · André Barros · Built in public, 2026</span>
        <nav aria-label="Elsewhere">
          <a href="https://www.linkedin.com/in/andrebarros-data/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/andrebarros6/" target="_blank" rel="noopener noreferrer">GitHub</a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </footer>
    </main>
  );
}
