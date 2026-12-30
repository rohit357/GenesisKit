import type { Meta, StoryObj } from "@storybook/react";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  CodeXml,
  Copy,
  Github,
  Moon,
  Play,
  Search,
  SlidersHorizontal,
  Sun,
  Terminal
} from "lucide-react";
import { Alert, Badge, Button, Card, Checkbox, Dialog, Input, Select, Switch } from "../index";
import { examples, snippet } from "./Examples";
import "./Library.css";

const meta = {
  includeStories: ["Explorer"],
  title: "Showcase/Library",
  parameters: { library: true, layout: "fullscreen", controls: { disable: true } }
} satisfies Meta;
export default meta;

const sections = ["Components", "Themes", "Motion"];
const categories = ["All", "Actions", "Forms", "Display", "Feedback", "Navigation"];
const themes = ["Genesis", "Midnight", "Emerald", "Rose"];
const themeClass = (name: string) => "gk-theme-" + name.toLowerCase();

function CopyButton({ text, install = false }: { text: string; install?: boolean }) {
  const [state, setState] = useState("idle");
  useEffect(() => {
    if (state === "idle") return;
    const reset = window.setTimeout(() => setState("idle"), 2000);
    return () => window.clearTimeout(reset);
  }, [state]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  };
  const label = state === "copied" ? "Copied" : state === "failed" ? "Select to copy" : "Copy code";
  const icon = state === "copied" ? <Check size={15} /> : <Copy size={15} />;
  return install ? (
    <button className="kit-install" onClick={copy} type="button" aria-label="Copy install command">
      <Terminal size={15} /> <span aria-live="polite">{state === "idle" ? text : label}</span>
      {icon}
    </button>
  ) : (
    <Button size="sm" onClick={copy} aria-live="polite">
      {icon}
      {label}
    </Button>
  );
}

function Catalog({ container, customize }: { container: Element | null; customize: () => void }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [sample, setSample] = useState<(typeof examples)[number]>();
  const search = useRef<HTMLInputElement>(null);
  const matches = examples.filter(
    (item) =>
      (filter === "All" || item.category === filter) &&
      item.name.toLowerCase().includes(query.trim().toLowerCase().replaceAll(" ", ""))
  );
  useEffect(() => {
    const focus = (event: KeyboardEvent) => {
      if (
        event.key === "/" &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !document.querySelector('[aria-modal="true"]') &&
        event.target instanceof HTMLElement &&
        !event.target.matches("input, textarea, select, [contenteditable]")
      ) {
        event.preventDefault();
        search.current?.focus();
      }
    };
    document.addEventListener("keydown", focus);
    return () => document.removeEventListener("keydown", focus);
  }, []);
  const code = sample && snippet(sample);

  return (
    <>
      <div className="kit-heading">
        <h1>
          Components <span aria-live="polite">{matches.length}</span>
        </h1>
        <div className="kit-tools">
          <div className="kit-search">
            <Search size={17} />
            <input
              ref={search}
              type="search"
              aria-label="Search components"
              placeholder="Search components…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {!query && <kbd>/</kbd>}
          </div>
          <Button variant="secondary" onClick={customize}>
            <SlidersHorizontal size={16} /> Customize
          </Button>
        </div>
      </div>
      <div className="kit-filters" role="group" aria-label="Filter by category">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="kit-grid">
        {matches.map(({ name, Demo, ...entry }, index) => (
          <section
            key={name}
            className="kit-tile"
            style={{ animationDelay: Math.min(index * 40, 200) + "ms" }}
          >
            <header>
              <h2>{name === "RadioGroup" ? "Radio Group" : name}</h2>
              <button
                type="button"
                className="kit-icon"
                aria-label={`View ${name} code`}
                title="View code"
                onClick={() => setSample({ name, Demo, ...entry })}
              >
                <CodeXml size={17} />
              </button>
            </header>
            <div className="kit-stage">
              <Demo container={container} />
            </div>
          </section>
        ))}
      </div>
      {matches.length === 0 && (
        <div className="kit-empty" role="status">
          <Search size={28} />
          <h2>No components found</h2>
          <Button
            variant="secondary"
            onClick={() => {
              setFilter("All");
              setQuery("");
              search.current?.focus();
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
      {sample && code && (
        <Dialog
          open
          container={container}
          onClose={() => setSample(undefined)}
          title={sample.name}
          size="lg"
          description="React starter example"
          footer={<CopyButton text={code} />}
        >
          <pre className="kit-code">
            <code>{code}</code>
          </pre>
        </Dialog>
      )}
    </>
  );
}

function Motion({ container }: { container: Element | null }) {
  const [replay, setReplay] = useState(0);
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(0);
  const [slow, setSlow] = useState(false);
  return (
    <>
      <div className="kit-heading">
        <h1>Motion</h1>
        <div className="kit-tools">
          <Switch
            label="Slow motion"
            checked={slow}
            onChange={() => {
              setSlow(!slow);
              setReplay((r) => r + 1);
            }}
          />
          <Button variant="secondary" onClick={() => setReplay((r) => r + 1)}>
            <Play size={15} /> Replay curves
          </Button>
        </div>
      </div>
      <div className="kit-grid">
        {[
          ["Fast", "140 ms", "fast", "standard", "40 100 0 20", "primary"],
          ["Enter", "220 ms", "enter", "out", "32 20 60 20", "success"],
          ["Emphasis", "310 ms", "emphasis", "spring", "44 -8 72 20", "danger"]
        ].map(([name, time, duration, ease, curve, tone]) => (
          <section key={name} className="kit-tile">
            <header>
              <h2>{name}</h2>
              <Badge>{time}</Badge>
            </header>
            <div className="kit-stage">
              <div className="kit-track" style={{ color: `var(--gk-color-${tone})` }}>
                <svg
                  key={replay}
                  aria-label={ease + " easing curve"}
                  role="img"
                  viewBox="-6 0 212 110"
                >
                  <path
                    d="M0 20h200M0 60h200M0 100h200M0 20v80M50 20v80M100 20v80M150 20v80M200 20v80"
                    stroke="var(--gk-color-border-subtle)"
                    fill="none"
                  />
                  <path
                    className="kit-line"
                    pathLength="1"
                    d={`M0 100C${curve} 200 20`}
                    stroke="currentColor"
                    strokeWidth="2.75"
                    fill="none"
                  />
                  <circle fill="currentColor" cy="100" r="4" />
                  <circle fill="currentColor" cx="200" cy="20" r="4" />
                </svg>
                <div>
                  <span
                    key={replay}
                    style={{
                      animationDuration: `calc(var(--gk-motion-${duration}) * ${slow ? 5 : 1})`,
                      animationTimingFunction: `var(--gk-ease-${ease})`
                    }}
                  />
                </div>
                <code>--gk-ease-{ease}</code>
              </div>
            </div>
          </section>
        ))}
        <section className="kit-tile">
          <header>
            <h2>Selection</h2>
          </header>
          <div className="kit-stage">
            <div className="kit-stack">
              <Switch label="Sync across devices" defaultChecked />
              <Checkbox label="Remember my choice" />
            </div>
          </div>
        </section>
        <section className="kit-tile">
          <header>
            <h2>Notification</h2>
          </header>
          <div className="kit-stage">
            <div className="kit-stack">
              <Alert key={notice} icon={<Check size={16} />} status="success">
                Your changes are live
              </Alert>
              <Button variant="link" onClick={() => setNotice((r) => r + 1)}>
                Replay notification
              </Button>
            </div>
          </div>
        </section>
        <section className="kit-tile">
          <header>
            <h2>Overlay</h2>
          </header>
          <div className="kit-stage">
            <Button onClick={() => setOpen(true)}>
              Open dialog <ArrowRight size={16} />
            </Button>
            <Dialog
              container={container}
              open={open}
              onClose={() => setOpen(false)}
              title="Dialog motion"
              footer={<Button onClick={() => setOpen(false)}>Done</Button>}
            >
              The backdrop fades in as the dialog settles into place.
            </Dialog>
          </div>
        </section>
      </div>
      <p className="kit-hint">
        Durations show the default timing. Reduced motion follows your device settings.
      </p>
    </>
  );
}

type Settings = { theme: string; personality: string; density: string };

export function Library({ initial }: { initial: Settings }) {
  const [section, setSection] = useState(sections[0]);
  const [theme, setTheme] = useState(initial.theme);
  const [personality, setPersonality] = useState(initial.personality);
  const [compact, setCompact] = useState(initial.density === "compact");
  const [customizing, setCustomizing] = useState(false);
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const light = useRef(theme === "gk-theme-midnight" ? "gk-theme-genesis" : theme);
  const dark = theme === "gk-theme-midnight";
  const scheme = [theme, personality !== "none" && personality].filter(Boolean).join(" ");
  const markup = `<main className="${scheme}"${compact ? ' data-density="compact"' : ""}>\n  {/* Your components */}\n</main>`;
  const choices = (
    <>
      <div className="kit-swatches" role="group" aria-label="Color theme">
        {themes.map((name) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            title={name}
            aria-pressed={theme === themeClass(name)}
            className={themeClass(name)}
            onClick={() => setTheme(themeClass(name))}
          >
            {theme === themeClass(name) && <Check size={16} />}
          </button>
        ))}
      </div>
      <Select
        label="Style"
        value={personality}
        onChange={(e) => setPersonality(e.target.value)}
        fullWidth
      >
        <option value="none">Default</option>
        <option value="gk-personality-soft">Soft</option>
        <option value="gk-personality-sharp">Sharp</option>
        <option value="gk-personality-glass">Glass</option>
      </Select>
      <Switch
        checked={compact}
        onChange={(e) => setCompact(e.target.checked)}
        label="Compact spacing"
      />
    </>
  );

  return (
    <div className={`kit ${scheme}`} data-density={compact ? "compact" : "comfortable"}>
      <div className="kit-bar" role="banner">
        <div className="kit-wrap">
          <div className="kit-brand">
            <svg viewBox="0 0 36 36" width="32" height="32" fill="currentColor" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => (
                <path key={i} transform={`rotate(${i * 30} 18 18)`} d="M15 1h5l3 11-5 1z" />
              ))}
            </svg>
            GenesisKit
          </div>
          <nav aria-label="Library">
            {sections.map((name) => (
              <button
                key={name}
                type="button"
                aria-current={section === name ? "page" : undefined}
                onClick={() => setSection(name)}
              >
                {name}
              </button>
            ))}
          </nav>
          <div className="kit-actions">
            <CopyButton text="npm i genesiskit" install />
            <a
              href="https://github.com/rohit357/GenesisKit"
              className="kit-icon"
              target="_blank"
              rel="noreferrer"
              aria-label="GenesisKit on GitHub"
            >
              <Github size={19} />
            </a>
            <button
              className="kit-icon"
              type="button"
              aria-label={dark ? "Use light theme" : "Use dark theme"}
              onClick={() => {
                if (!dark) light.current = theme;
                setTheme(dark ? light.current : "gk-theme-midnight");
              }}
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
          </div>
        </div>
      </div>
      <main className="kit-wrap">
        {section === "Components" && (
          <Catalog container={container} customize={() => setCustomizing(true)} />
        )}
        {section === "Themes" && (
          <>
            <div className="kit-heading">
              <h1>Themes</h1>
              <Button onClick={() => setSection("Components")}>
                View components <ArrowRight size={16} />
              </Button>
            </div>
            <div className="kit-grid">
              {themes.map((name) => (
                <div
                  key={name}
                  className={`kit-theme ${themeClass(name)} ${personality === "none" ? "" : personality}`}
                >
                  <Card
                    title={name}
                    headerAction={
                      themeClass(name) === theme ? (
                        <Badge dot variant="success">
                          Current
                        </Badge>
                      ) : undefined
                    }
                  >
                    <div className="kit-stack">
                      <Input label="Workspace" placeholder="Design studio" />
                      <Switch defaultChecked label="Enable sharing" />
                      <Button
                        onClick={() => setTheme(themeClass(name))}
                        disabled={themeClass(name) === theme}
                      >
                        {themeClass(name) === theme ? "Selected" : `Use ${name}`}
                      </Button>
                    </div>
                  </Card>
                </div>
              ))}
              <Card title="Customize">
                <div className="kit-stack">{choices}</div>
              </Card>
              <Card title="Theme code">
                <div className="kit-stack">
                  <pre className="kit-code">
                    <code>{markup}</code>
                  </pre>
                  <CopyButton text={markup} />
                </div>
              </Card>
            </div>
          </>
        )}
        {section === "Motion" && <Motion container={container} />}
      </main>
      <div ref={setContainer} />
      {customizing && (
        <Dialog
          open
          container={container}
          size="sm"
          title="Customize"
          onClose={() => setCustomizing(false)}
          footer={
            <>
              <Button
                variant="ghost"
                onClick={() => {
                  setTheme(initial.theme);
                  setPersonality(initial.personality);
                  setCompact(initial.density === "compact");
                }}
              >
                Reset
              </Button>
              <Button onClick={() => setCustomizing(false)}>Done</Button>
            </>
          }
        >
          <div className="kit-stack">{choices}</div>
        </Dialog>
      )}
    </div>
  );
}

export const Explorer: StoryObj<typeof meta> = {
  render: (_, { globals }) => (
    <Library
      key={`${globals.theme}-${globals.density}-${globals.personality}`}
      initial={{
        theme: globals.theme ?? "gk-theme-genesis",
        personality: globals.personality ?? "none",
        density: globals.density ?? "comfortable"
      }}
    />
  )
};
