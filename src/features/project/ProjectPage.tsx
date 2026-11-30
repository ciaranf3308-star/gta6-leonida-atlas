import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import {
  GTADB_LICENSE_URL,
  GTADB_BASEMAP_REVISION,
  GTADB_PINNED_DATA_URL,
  GTADB_PREFERRED_SOURCE,
  GTADB_REVISION,
  GTADB_SOURCE,
} from "../street-leonida/gtadb";
import { projectPath, publicPath } from "./public-path";
import { LEONIDA_ATLAS_RELEASES } from "../street-leonida/releases";
import { AnalyticsPreferences } from "../../app/AnalyticsConsent";
import { ATLAS_PROJECT_META } from "../../app/seo";
import { COMPLETION_SOURCE } from "../../data/completion";
import "./project.css";

export interface ProjectPageProps {
  page: string;
  onClose: () => void;
}

const pages = [
  ["about", "About the atlas"],
  ["documentation", "Documentation"],
  ["credits", "Credits & sources"],
  ["contributing", "Contributing"],
  ["changelog", "Changelog"],
  ["licenses", "Licenses"],
] as const;

function Section({
  title,
  children,
  id,
}: {
  title: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section className="project-section" id={id} tabIndex={id ? -1 : undefined}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function About() {
  return (
    <>
      <p className="project-lead">
        An independent atlas that makes GTA VI location evidence legible,
        explorable and honest about its limits.
      </p>
      <p className="project-release-version">
        Current release:{" "}
        <a href="#release-history">{LEONIDA_ATLAS_RELEASES[0]!.version}</a>
      </p>
      <Section title="Why this exists">
        <p>
          Trailers, screenshots and community research reveal fragments of Leonida. The
          atlas gives them a shared frame — never mistaking an estimate for confirmed
          geography.
        </p>
        <p>
          This is a community project, not an official map, a leaked game asset or a promise
          that every road and landmark will appear in the released game.
        </p>
      </Section>
      <Section title="What approximate means">
        <p>
          Community-derived positions can change when better evidence arrives. Uncertainty
          stays visible; unknown stays unknown, never guessed.
        </p>
      </Section>
      <Section title="Your own atlas">
        <p>
          Explore as a guest, keep favorites and notes, add markers. Your edits live in
          this browser — export a backup to keep a portable copy.
        </p>
        <p>
          Personal annotations are separate from the source catalogue. They never turn a community estimate into a confirmed location.
        </p>
      </Section>
      <AnalyticsPreferences />
      <Section title="Independent by design">
        <p>
          The public application builds as static files and runs without a CMS,
          private server or account. Its source code is licensed under
          AGPL-3.0-only.
        </p>
      </Section>
      <Section title="Where ViceWire is used" id="deployments">
        <ul>
          <li>
            <a href="https://ciaranf3308-star.github.io/gta6-leonida-atlas/">
              GitHub Pages
            </a>{" "}
            hosts this build, deployed from the{" "}
            <a href="https://github.com/ciaranf3308-star/gta6-leonida-atlas">
              VICEWIRE repository
            </a>{" "}
            (<code>spoiler-free-pwa</code> branch).
          </li>
          <li>
            <a href="https://gta6state.com/">GTA6State</a> and{" "}
            <a href="https://zonepedia.com/">Zonepedia</a> host the
            upstream Leonida Atlas — not this fork.
          </li>
        </ul>
      </Section>
      <Section title="Release history" id="release-history">
        <p>Every release since v0.5.0, from newest to oldest.</p>
        <ol className="project-release-history">
          {LEONIDA_ATLAS_RELEASES.map((release, index) => (
            <li key={release.version} className="project-release-card">
              <div className="project-release-meta">
                <a
                  href={`https://github.com/ciaranf3308-star/gta6-leonida-atlas/releases/tag/${release.version}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {release.version}
                </a>
                {index === 0 && (
                  <span className="project-release-current">Current</span>
                )}
                <time dateTime={release.date}>{release.date}</time>
              </div>
              <h3>{release.title}</h3>
              <p>{release.summary}</p>
            </li>
          ))}
        </ol>
        <a href={projectPath("changelog")}>Full changelog</a>
      </Section>
    </>
  );
}

function Documentation() {
  return (
    <>
      <p className="project-lead">
        How source records, evidence labels and local work fit together.
      </p>
      <Section title="Explore and organize">
        <p>
          Search by name, tag or source identifier. Use layers and filters to
          narrow the map, then select a place to inspect its source, coordinates
          and uncertainty. Save a favorite, add a note or include it in a
          collection.
        </p>
        <p>
          Personal markers describe your own observations. Their positions use
          the same game-coordinate frame as the catalogue. They remain clearly
          identified as personal data.
        </p>
      </Section>
      <Section title="Shared coordinates">
        <p>
          The coordinate plane represents Leonida game units, never real-world
          latitude and longitude. The calibrated transform is{" "}
          <code>world x = GTADB x × 2</code> and{" "}
          <code>world z = −GTADB y × 2</code>. The legacy SVG map uses that
          world z value for its vertical axis. The main atlas and 3D
          reconstruction stay aligned with the same source records.
        </p>
        <p>
          Missing coordinates remain missing; zero is a valid coordinate and is
          never a substitute for unknown placement. Real-world analogue
          coordinates are provenance only.
        </p>
      </Section>
      <Section title="Evidence and uncertainty">
        <dl className="project-definitions">
          <dt>CONFIRMED</dt>
          <dd>
            Official visual identity or existence supported by Rockstar media;
            this does not confirm a community-mapped position.
          </dd>
          <dt>SUPPORTED</dt>
          <dd>A community identification with usable source context.</dd>
          <dt>APPROXIMATE</dt>
          <dd>
            Community-estimated position, generalized cartography or
            reconstructed geometry.
          </dd>
          <dt>UNKNOWN</dt>
          <dd>
            Unknown names, absent coverage, missing positions or source-flagged
            uncertainty.
          </dd>
        </dl>
        <p>
          Source flags such as unconfirmed, may not exist, cancelled, fictional,
          demolished and duplicate are retained. They are not interchangeable
          confidence scores.
        </p>
      </Section>
      <Section title="Cartography">
        <p>
          The 2D basemap has two views of the same real geography. The
          island view (zoomed out) is one AI illustration traced from
          the real GTADB map: the coastline, the lake, the cities and
          the airport sit where the real map puts them, and the sea
          around them is the illustration&apos;s own sea — anything the
          generator invented out in the open water was cut back to the
          real coastline, so no invented islands. Zoom in to street
          level and it is the real in-game map itself — GTADB&apos;s
          In-Game Day tiles (map artwork © Rockstar Games), served as
          tiles so it stays sharp at full zoom, through one realism
          filter (deeper teal sea, warmer land, richer greens, warm
          cream roads, fine grain): the geography is the real GTADB
          geometry, 1:1 — a pin on a road stays on that road — and the
          colour and texture are illustrative. Neither view creates a
          place, a name or a pin; place data stays verified-only.
          Place positions on either view are approximate community
          data, never official coordinates.
        </p>
        <p>
          Unmapped margins represent absent source coverage, not evidence of
          sea. County extents in the county picker are estimates from GTADB
          records that name the county; no official boundary lines are
          published.
        </p>
      </Section>
      <Section title="Local data and backups">
        <p>
          Favorites, notes, collections, markers and preferences are stored
          locally in IndexedDB. A successful save depends on browser storage
          being available. Clearing site data removes those local records;
          private browsing and storage limits can affect persistence.
        </p>
        <p>
          Use export to save a versioned JSON backup. Import validates its
          contents and presents a preview before merging with existing data. A
          backup contains personal notes and markers, so share it deliberately.
        </p>
      </Section>
    </>
  );
}

function Credits() {
  return (
    <>
      <p className="project-lead">
        Community cartography and official references keep their own sources and
        rights.
      </p>
      <Section title="GTADB / Map GTA">
        <p>
          GTA VI Landmarks Data and GTA VI Map Tiles are provided by{" "}
          <a href={GTADB_PREFERRED_SOURCE} target="_blank" rel="noreferrer">
            GTADB / Map GTA
          </a>{" "}
          and its contributors. The 2D basemap is GTADB&apos;s In-Game Day map
          tiles (map artwork © Rockstar Games), distributed through GTADB.
        </p>
        <p>
          The pinned revision is{" "}
          <code className="project-revision">{GTADB_REVISION}</code>. The
          catalogue contains 4,380 records: 4,286 positioned records and 94
          without coordinates.
        </p>
        <p>
          <a
            href={`${GTADB_SOURCE}/tree/${GTADB_BASEMAP_REVISION}/maps`}
            target="_blank"
            rel="noreferrer"
          >
            Pinned map source
          </a>{" "}
          ·{" "}
          <a href={GTADB_PINNED_DATA_URL} target="_blank" rel="noreferrer">
            Pinned landmark source
          </a>{" "}
          ·{" "}
          <a href={GTADB_LICENSE_URL} rel="license noreferrer" target="_blank">
            Creative Commons Attribution 4.0 International
          </a>
          .
        </p>
        <p>
          Our presentation recolors and generalizes source pixels, excludes
          non-geographic legend and screenshot areas, and adds decorative coast
          emphasis. The water halo is not bathymetry. No source-author
          endorsement is implied.
        </p>
        <p>
          <a href={publicPath("assets/gta6-leonida-atlas/ATTRIBUTION.md")}>
            Complete basemap attribution
          </a>{" "}
          ·{" "}
          <a href={publicPath("assets/gta6-leonida-atlas/metadata.json")}>
            Generation manifest
          </a>
          .
        </p>
      </Section>
      <Section title="gta6-leonida-map-data / gta6maps.io">
        <p>
          County stunt-jump counts (130 across Leonida) and the 100%
          completion thresholds (19 categories, 1,790 required) come from{" "}
          <a href={COMPLETION_SOURCE.repo} target="_blank" rel="noreferrer">
            gta6-leonida-map-data
          </a>{" "}
          (gta6maps.io), pinned at commit{" "}
          <code className="project-revision">{COMPLETION_SOURCE.commit.slice(0, 7)}</code>.
          The dataset is licensed under{" "}
          <a href={COMPLETION_SOURCE.licenseUrl} rel="license noreferrer" target="_blank">
            Creative Commons Attribution 4.0 International
          </a>{" "}
          and archived at{" "}
          <a href={COMPLETION_SOURCE.doiUrl} target="_blank" rel="noreferrer">
            Zenodo DOI {COMPLETION_SOURCE.doi}
          </a>
          .
        </p>
        <p>
          Only the aggregate counts were used: stunt jumps per county and the
          per-category required / total numbers. The dataset&apos;s 798 marker
          positions were NOT imported — they are schematic coordinates on the
          source&apos;s own map, typically ~2 km from the verified GTADB
          position for the same place, and every one of the 774 markers that
          match a GTADB record duplicates a place the atlas already carries.
          County extents shown in the atlas remain estimates: the official
          poster prints county names but no boundary lines.
        </p>
      </Section>
      <Section title="Open GTA 6 Map (fbritoferreira)">
        <p>
          346 collectible-card candidate pins come from the{" "}
          <a href="https://github.com/fbritoferreira/gta6" target="_blank" rel="noreferrer">
            Open GTA 6 Map
          </a>{" "}
          (fbritoferreira), pinned at commit{" "}
          <code className="project-revision">77cd5024</code> (28 Nov 2026),
          licensed under{" "}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            rel="license noreferrer"
            target="_blank"
          >
            Creative Commons Attribution 4.0 International
          </a>
          . Positions are converted from that file&apos;s map coordinates and
          cross-referenced against gtatown&apos;s public Sources citations;
          the coordinates always come from the Open GTA 6 Map file, never
          from gtatown&apos;s compilation. The 83 cards gtatown shows with no
          matching Open GTA 6 Map record stay unmapped.
        </p>
        <p>
          These pins are candidates, not verified building positions: each
          pin sits on the converted coordinate and carries evidence
          &ldquo;approximate&rdquo;, with its own source link on the card
          sheet. The 40 host-pinned cards keep their verified GTADB
          positions and were never moved to match one; where the Open GTA 6
          Map position disagrees with a host pin, the disagreement is
          recorded as a conflict note on the card, never resolved silently.
          No screenshots, printed card text or artwork from any source are
          bundled. If a position here was copied from a closed map, the CC
          BY grant does not cover it — see the takedown procedure in the
          import provenance note (scripts/fbrito-import-manifest.json in
          the repository).
        </p>
        <p>
          The same file supplies 1,921 further candidate pins (29 Nov
          2026): basketball hoops, magazines and books, standout
          vehicles, Cocaine Flamingos, yellow loot boxes, drug stashes,
          SCOOP containers, meteorites, murals and street art, shipwreck
          treasure, easter eggs, messages in a bottle, underwater
          packages, luxury watches, WAiNK scans and one meditation spot —
          every kind the map had no pin for. The same rules hold: positions
          come from the Open GTA 6 Map file, never from gtatown&apos;s
          compilation, except 6 spots gtatown&apos;s public API alone
          carries (4 WAiNK sculptures/landmarks, 1 SCOOP container, 1
          luxury watch in a safe), each labelled with its gtatown page.
          Drug stashes are split from loot boxes by name — a stash-named
          package is a stash, a named item is a loot box — and a
          &ldquo;Cocaine Flamingo&rdquo; named inside the package list is
          a flamingo, not a stash. See the import provenance note
          (hidden_files/v0333-data/IMPORT-OVERRIDE.md) and the manifest
          (scripts/fbrito-collectibles-manifest.json).
        </p>
        <p>
          The same file supplies 806 shop pins (30 Nov 2026): clothes
          shops, hair salons, shoe shops, tattoo parlours, Ammu-Nations,
          gas stations, electronics shops, car washes, vehicle rentals,
          mod shops, street-food vendors, bars, restaurants, nightclubs,
          convenience stores, liquor stores, Pay &apos;n&apos; Spray
          garages, pawn shops, arcade cabinets, pool tables and mini-golf
          courses — the shops the map was missing, which is why the
          Weapons layer showed 3 gun shops and the Style layer 7. The
          same rules hold: positions come from the Open GTA 6 Map file,
          never from gtatown&apos;s compilation, except 11 spots
          gtatown&apos;s public API alone carries (5 restaurants, 1 car
          wash, 5 pawn shops), each labelled with its gtatown page. A
          &ldquo;fence&rdquo; record is a pawn shop — the record names
          say so (Vice City Pawn, La Perle Pawn Shop, Hamlet Pawn) — and
          the 18 hair salons include the barbers. ATMs (161) and EV
          chargers (89) are held out as utility, not shops; the 22 banks
          are already shown as Bank jobs &amp; vaults; the 7
          &ldquo;Comics&rdquo; records are magazine-rack spots already
          carried as magazine pins, not shops. No pin claims enterability
          — the file never states it per shop — so no robbery-shop or
          interior opportunity derives from these pins. See the import
          provenance note (hidden_files/v0335-shops/JOIN-REPORT.md) and
          the manifest (scripts/fbrito-shops-manifest.json).
        </p>
      </Section>
      <Section title="Rockstar Games references">
        <p>
          Official Rockstar trailers, screenshots and webpages inform visual
          identity and existence. They do not establish the precision of
          community placement. A source citation does not grant a reuse license.
        </p>
        <p>
          Grand Theft Auto, GTA, Rockstar Games, their marks and official media
          belong to their respective rights holders. This independent project is
          not affiliated with, endorsed by or sponsored by Rockstar Games or
          Take-Two Interactive.
        </p>
        <p>
          <a
            href="https://www.rockstargames.com/VI"
            target="_blank"
            rel="noreferrer"
          >
            Official Grand Theft Auto VI website
          </a>
          .
        </p>
      </Section>
      <Section title="Visual direction and reconstruction">
        <p>
          An illustrated map informed the original hierarchy, restrained
          linework and broad color language only; its coastline, labels and
          geometry were not reused. Procedural geometry and generated material
          or vegetation studies are reconstruction assets, not extracted GTA VI
          game assets. Their rights status remains separate from the CC BY 4.0
          map data.
        </p>
      </Section>
      <Section title="Built with">
        <p>
          React and TypeScript provide the application, Vite builds static
          files, Leaflet provides the main map interactions, Dexie handles
          IndexedDB storage, and Three.js renders the optional reconstruction.
          The travel map retains its native SVG coordinate layer. Interface
          typography uses Inter and Oswald. Dependencies retain their own
          licenses.
        </p>
      </Section>
    </>
  );
}

function Contributing() {
  return (
    <>
      <p className="project-lead">
        Make evidence easier to inspect, without overstating what it proves.
      </p>
      <Section title="Evidence contributions">
        <p>
          A useful correction includes the proposed place or viewpoint, a stable
          public source URL, its publisher, what the source visibly establishes
          and an evidence level that matches the claim. Proximity, memory or
          repeated community lore alone are not enough.
        </p>
        <ul>
          <li>
            Separate an official appearance reference from community-estimated
            placement.
          </li>
          <li>Keep missing coordinates unknown; never substitute zero.</li>
          <li>
            Do not infer roads, boundaries or names from neighboring landmarks.
          </li>
          <li>
            Include attribution and rights information for contributed material.
          </li>
          <li>
            Retain source identifiers and explain changes to imported records.
          </li>
        </ul>
      </Section>
      <Section title="Code contributions and forks">
        <p>
          Use the contribution instructions and issue tracker in the repository
          or fork you are working with. Include a focused description, expected
          behavior and relevant verification. Coordinate transforms, evidence
          labels and the separation between source data and personal edits must
          remain intact.
        </p>
        <p>
          The public application should build and run as a guest without private
          credentials. Keep credentials and local configuration out of source
          changes. Optional integrations must remain explicit and independently
          configurable.
        </p>
      </Section>
      <Section title="Personal annotations">
        <p>
          Local notes and markers are a useful place to collect observations
          before proposing a source correction. Exporting a backup shares those
          annotations; it does not submit them to the project or publish a
          change to the source catalogue.
        </p>
      </Section>
    </>
  );
}

function Changelog() {
  return (
    <>
      <p className="project-lead">
        ViceWire release history, starting with v0.5.0.
      </p>
      {LEONIDA_ATLAS_RELEASES.map((release) => (
        <Section key={release.version} title={release.title}>
          <p className="project-release-version">
            {release.version} ·{" "}
            <time dateTime={release.date}>
              {new Date(`${release.date}T00:00:00Z`).toLocaleDateString(
                "en-GB",
                {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                },
              )}
            </time>{" "}
            · {release.status === "public" ? "Released" : "In preparation"}
          </p>
          <p>{release.summary}</p>
          <h3>What is included</h3>
          <ul>
            {release.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3>Verification</h3>
          <ul>
            {release.verification.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      ))}
      <p>
        Detailed verification scope and browser limitations are recorded in the
        repository’s release documentation.
      </p>
    </>
  );
}

function Licenses() {
  return (
    <>
      <p className="project-lead">
        Project code, community data and third-party references have separate
        rights.
      </p>
      <Section title="Project code">
        <p>
          Original GTA6 Leonida Atlas source code in this repository is licensed
          under the GNU Affero General Public License v3.0 only (
          <code>AGPL-3.0-only</code>). The repository’s LICENSE contains the
          full terms. See THIRD_PARTY_LICENSES.md for third-party notices.
        </p>
      </Section>
      <Section title="GTADB-derived data and cartography">
        <p>
          GTADB landmark data and In-Game Day map tiles remain under{" "}
          <a href={GTADB_LICENSE_URL} rel="license noreferrer" target="_blank">
            Creative Commons Attribution 4.0 International
          </a>
          . Retain attribution to GTADB and its contributors, link to the
          license and identify adaptations.
        </p>
        <p>
          Adaptations include coordinate transforms, filtering, rendering
          windows, generalized and recolored basemap presentation, and derived
          metadata. The <a href={projectPath("credits")}>credits page</a>{" "}
          identifies the pinned source and local generation manifest.
        </p>
        <p>
          Any code copied directly from GTADB remains subject to its original
          MIT license and copyright notices where applicable.
        </p>
      </Section>
      <Section title="Rockstar and other third-party material">
        <p>
          Rockstar Games material is cited as reference evidence and remains the
          property of its rights holders. It is not licensed with this project’s
          code or the cartographic layer. A citation does not grant reuse
          rights. Other third-party assets retain their owners’ stated licenses.
        </p>
        <p>
          Procedural and generated reconstruction studies are distinct from the
          GTADB source data. Consult the repository’s asset notices for their
          reuse status.
        </p>
      </Section>
    </>
  );
}

const content: Record<string, () => ReactNode> = {
  about: About,
  documentation: Documentation,
  credits: Credits,
  contributing: Contributing,
  changelog: Changelog,
  licenses: Licenses,
};

export default function ProjectPage({ page, onClose }: ProjectPageProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const selected = content[page] ? page : "about";
  const Content = content[selected]!;
  const title = ATLAS_PROJECT_META[selected]!.heading;
  useEffect(() => {
    const previousFocus = document.activeElement;
    const fragment = window.location.hash.slice(1);
    const destination = ["analytics-preferences", "release-history"].includes(
      fragment,
    )
      ? document.getElementById(fragment)
      : null;
    if (destination) {
      destination.scrollIntoView({ block: "start" });
      destination.focus({ preventScroll: true });
    } else closeRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected)
        previousFocus.focus();
    };
  }, [onClose]);
  return (
    <main className="project-page" aria-label={title}>
      <header className="project-header">
        <a href={publicPath("")} className="project-brand">
          VICE<span>WIRE</span>
        </a>
        <button ref={closeRef} type="button" onClick={onClose}>
          Back to the atlas
        </button>
      </header>
      <div className="project-layout">
        <nav className="project-navigation" aria-label="Project pages">
          {pages.map(([key, label]) => (
            <a
              key={key}
              href={projectPath(key)}
              aria-current={selected === key ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <article className="project-article">
          <p className="project-eyebrow">
            VICEWIRE · INDEPENDENT COMMUNITY PROJECT
          </p>
          <h1>{title}</h1>
          <Content />
          <footer>
            Community-estimated geography · Not an official Rockstar map
          </footer>
        </article>
      </div>
    </main>
  );
}
