"use client";

import { fetchAnalysis, fetchSuggestions } from "@/lib/api";
import type { BioAnalysis, SearchSuggestion } from "@/lib/schemas";
import { Badge, Panel, SectionTitle } from "@/components/ui";
import { HeroMolecules, ProteinViewer } from "@/components/visuals";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  BookOpen,
  ChevronDown,
  Dna,
  Github,
  Info,
  Loader2,
  Microscope,
  Moon,
  Network,
  Search,
  Star
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Providers } from "@/components/providers";

const popularSuggestions = ["TP53 R175H", "BRCA1 c.68_69del", "EGFR L858R", "CFTR F508del"];

export default function Page() {
  return (
    <Providers>
      <BioLens />
    </Providers>
  );
}

function BioLens() {
  const [query, setQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [recent, setRecent] = useState<string[]>(["TP53 R175H", "BRCA1 c.68_69del"]);
  const hasDashboard = activeQuery.length > 0;
  const analysis = useQuery({
    queryKey: ["analysis", activeQuery],
    queryFn: () => fetchAnalysis(activeQuery),
    enabled: hasDashboard,
    staleTime: 1000 * 60 * 10
  });

  function submit(next = query) {
    const clean = next.trim();
    if (!clean) return;
    setQuery(clean);
    setActiveQuery(clean);
    setRecent((items) => [clean, ...items.filter((item) => item !== clean)].slice(0, 6));
  }

  return (
    <main className="min-h-screen bg-radial-blue">
      <Nav query={query} setQuery={setQuery} onSubmit={submit} compact={hasDashboard} />
      <AnimatePresence mode="wait">
        {!hasDashboard ? (
          <Landing key="landing" query={query} setQuery={setQuery} onSubmit={submit} recent={recent} />
        ) : (
          <Dashboard key="dashboard" data={analysis.data} loading={analysis.isLoading} error={analysis.error} recent={recent} onSelect={submit} />
        )}
      </AnimatePresence>
    </main>
  );
}

function Nav({ query, setQuery, onSubmit, compact }: { query: string; setQuery: (value: string) => void; onSubmit: (value?: string) => void; compact: boolean }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-obsidian/78 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-5">
        <Link href="/" className="flex items-center gap-3 transition hover:text-cyan">
          <div className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-cyan/30 bg-cyan/10 text-cyan">
            <Dna size={19} />
          </div>
          <span className="text-base font-semibold">BioLens</span>
        </Link>
        {compact && (
          <SearchBox value={query} onChange={setQuery} onSubmit={onSubmit} small />
        )}
        <div className="ml-auto flex items-center gap-2 text-muted">
          <button className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-line bg-white/[0.03]" aria-label="Dark mode only" disabled>
            <Moon size={17} />
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-line bg-white/[0.03]" aria-label="GitHub">
            <Github size={17} />
          </button>
          <button className="hidden h-9 items-center gap-2 rounded-[8px] border border-line bg-white/[0.03] px-3 text-sm sm:flex">
            <Info size={15} /> About
          </button>
        </div>
      </div>
    </header>
  );
}

function Landing({ query, setQuery, onSubmit, recent }: { query: string; setQuery: (value: string) => void; onSubmit: (value?: string) => void; recent: string[] }) {
  return (
    <motion.section className="relative min-h-[calc(100vh-4rem)] overflow-hidden px-5 py-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <HeroMolecules />
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center pt-16 text-center">
        <Badge tone="cyan">Retrieved evidence first. AI second.</Badge>
        <motion.h1
          className="mt-8 max-w-4xl text-balance text-5xl font-semibold leading-[1.02] text-text sm:text-7xl"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Explore Human Protein Mutations
        </motion.h1>
        <p className="mt-5 max-w-2xl text-lg font-light text-muted sm:text-xl">
          Understand genetic variants through AI-powered biological analysis.
        </p>
        <div className="mt-10 w-full max-w-2xl">
          <SearchBox value={query} onChange={setQuery} onSubmit={onSubmit} />
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {popularSuggestions.map((item) => (
              <button key={item} onClick={() => onSubmit(item)} className="rounded-full border border-line bg-white/[0.04] px-4 py-2 font-mono text-xs text-muted transition hover:border-cyan/40 hover:text-cyan">
                {item}
              </button>
            ))}
          </div>
          <div className="mt-8 flex justify-center gap-3 text-xs text-muted">
            <span>Recent</span>
            {recent.slice(0, 3).map((item) => <span key={item} className="font-mono text-text/80">{item}</span>)}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function SearchBox({ value, onChange, onSubmit, small = false }: { value: string; onChange: (value: string) => void; onSubmit: (value?: string) => void; small?: boolean }) {
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const debounced = useDebouncedValue(value, 220);
  const trimmed = debounced.trim();
  const suggestionQuery = useQuery({
    queryKey: ["suggestions", trimmed],
    queryFn: () => fetchSuggestions(trimmed),
    enabled: focused && trimmed.length >= 1,
    staleTime: 1000 * 60 * 5
  });
  const options = suggestionQuery.data ?? [];
  const showMenu = focused && value.trim().length >= 1;
  const activeOption = options[activeIndex] ?? options[0];

  function choose(option: SearchSuggestion) {
    onChange(option.value);
    onSubmit(option.value);
    setFocused(false);
  }

  function submitSelection() {
    const trimmedValue = value.trim();
    const exact = options.find((option) => option.value.toLowerCase() === trimmedValue.toLowerCase());
    if (exact) {
      choose(exact);
      return;
    }
    if (activeOption) {
      choose(activeOption);
      return;
    }
    if (trimmedValue) {
      onSubmit(trimmedValue);
      setFocused(false);
    }
  }

  return (
    <div className={`relative ${small ? "mx-auto hidden max-w-md flex-1 md:block" : "w-full"}`}>
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={small ? 17 : 21} />
      <input
        value={value}
        onFocus={() => setFocused(true)}
        onBlur={() => window.setTimeout(() => setFocused(false), 140)}
        onChange={(event) => {
          onChange(event.target.value);
          setActiveIndex(0);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex((index) => Math.min(index + 1, Math.max(options.length - 1, 0)));
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex((index) => Math.max(index - 1, 0));
          }
          if (event.key === "Enter") {
            event.preventDefault();
            submitSelection();
          }
          if (event.key === "Escape") setFocused(false);
        }}
        placeholder="Start with a gene: TP53..."
        role="combobox"
        aria-expanded={showMenu}
        aria-autocomplete="list"
        className={`w-full rounded-[8px] border border-cyan/25 bg-panel/88 pl-12 pr-4 text-text outline-none transition focus:border-cyan focus:shadow-glow ${small ? "h-10 text-sm" : "h-16 text-lg"}`}
      />
      {showMenu && (
        <div className={`absolute left-0 right-0 z-40 mt-2 overflow-hidden rounded-[8px] border border-line bg-[#0b0f16] text-left shadow-lift ${small ? "top-10" : "top-16"}`}>
          <div className="border-b border-line px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-muted">
            Select a verified candidate
          </div>
          {suggestionQuery.isLoading && (
            <div className="flex items-center gap-2 px-4 py-4 text-sm text-muted">
              <Loader2 size={15} className="animate-spin text-cyan" />
              Searching public sources
            </div>
          )}
          {!suggestionQuery.isLoading && options.length === 0 && (
            <div className="px-4 py-4">
              <p className="text-sm text-text">No verified suggestion found.</p>
              <p className="mt-1 text-xs leading-5 text-muted">Try a gene symbol first, then refine with a variant, for example <span className="font-mono text-cyan">TP53 R175H</span>.</p>
            </div>
          )}
          {options.map((option, index) => (
            <button
              key={`${option.source}-${option.value}-${index}`}
              type="button"
              onMouseDown={(event) => {
                event.preventDefault();
                choose(option);
              }}
              onMouseEnter={() => setActiveIndex(index)}
              className={`grid w-full grid-cols-[1fr_auto] gap-3 px-4 py-3 text-left transition ${index === activeIndex ? "bg-cyan/10" : "hover:bg-white/[0.04]"}`}
            >
              <span className="min-w-0">
                <span className="block font-mono text-sm text-text">{option.label}</span>
                <span className="mt-1 block truncate text-xs text-muted">{option.detail}</span>
              </span>
              <span className="self-center rounded-full border border-line px-2 py-1 text-[11px] text-cyan">{option.source}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function useDebouncedValue(value: string, delay: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

function Dashboard({ data, loading, error, recent, onSelect }: { data?: BioAnalysis; loading: boolean; error: Error | null; recent: string[]; onSelect: (value: string) => void }) {
  return (
    <motion.div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 py-6 lg:grid-cols-[220px_1fr]" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <aside className="hidden lg:block">
        <Panel className="sticky top-24">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium"><Star size={16} className="text-cyan" /> Search History</div>
          <div className="space-y-2">
            {recent.map((item) => (
              <button key={item} onClick={() => onSelect(item)} className="w-full rounded-[8px] border border-line bg-white/[0.03] px-3 py-2 text-left font-mono text-xs text-muted transition hover:border-cyan/40 hover:text-cyan">
                {item}
              </button>
            ))}
          </div>
        </Panel>
      </aside>
      {error ? <DashboardError message={error.message} /> : loading || !data ? <DashboardSkeleton /> : <DashboardContent data={data} />}
    </motion.div>
  );
}

function DashboardError({ message }: { message: string }) {
  return (
    <Panel className="min-h-[360px]">
      <SectionTitle eyebrow="Data Connection" title="Unable to retrieve live evidence" />
      <p className="max-w-2xl text-sm leading-6 text-muted">
        BioLens could not reach the live backend or one of the upstream public data services. The dashboard is intentionally not filling gaps with guessed biology.
      </p>
      <div className="mt-5 rounded-[8px] border border-danger/25 bg-danger/10 p-4 font-mono text-xs text-danger">
        {message}
      </div>
    </Panel>
  );
}

function DashboardSkeleton() {
  return (
    <div className="grid gap-5">
      <div className="shimmer h-36 rounded-[8px]" />
      <div className="grid gap-5 xl:grid-cols-2">
        <div className="shimmer h-80 rounded-[8px]" />
        <div className="shimmer h-80 rounded-[8px]" />
      </div>
      <div className="shimmer h-96 rounded-[8px]" />
    </div>
  );
}

function DashboardContent({ data }: { data: BioAnalysis }) {
  return (
    <div className="grid gap-5">
      <Overview data={data} />
      <div className="grid gap-5 xl:grid-cols-[1.05fr_.95fr]">
        <GeneInfo data={data} />
        <ProteinInfo data={data} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[.95fr_1.05fr]">
        <DiseaseTimeline data={data} />
        <StructureAndPathway data={data} />
      </div>
      <ResearchPapers data={data} />
    </div>
  );
}

function Overview({ data }: { data: BioAnalysis }) {
  const items = [
    ["Gene", data.overview.gene],
    ["Mutation", data.overview.mutation],
    ["Protein Position", data.overview.proteinPosition],
    ["Mutation Type", data.overview.mutationType],
    ["Clinical", data.overview.clinicalSignificance],
    ["Coordinates", data.overview.coordinates]
  ];
  return (
    <Panel>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <SectionTitle eyebrow="Mutation Overview" title={`${data.overview.gene} ${data.overview.mutation}`} />
        <div className="flex flex-wrap gap-2">{data.overview.referenceIds.map((id) => <Badge key={id} tone="violet">{id}</Badge>)}</div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        {items.map(([label, value]) => (
          <div key={label} className="rounded-[8px] border border-line bg-white/[0.03] p-4">
            <p className="text-xs text-muted">{label}</p>
            <p className="mt-2 break-words font-mono text-sm text-text">{value}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function GeneInfo({ data }: { data: BioAnalysis }) {
  return (
    <Panel>
      <SectionTitle eyebrow="Gene Information" title={data.overview.gene} />
      <p className="text-sm leading-6 text-muted">{data.gene.description}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Metric icon={<Dna size={16} />} label="Chromosome" value={data.gene.chromosome} />
        <Metric icon={<Activity size={16} />} label="Gene length" value={`${data.gene.length.toLocaleString()} bp`} />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">{data.gene.aliases.map((alias) => <Badge key={alias}>{alias}</Badge>)}</div>
      <details className="mt-5 rounded-[8px] border border-line p-4" open>
        <summary className="flex cursor-pointer items-center justify-between text-sm font-medium">Known functions <ChevronDown size={16} /></summary>
        <ul className="mt-3 space-y-2 text-sm text-muted">{data.gene.functions.map((item) => <li key={item}>{item}</li>)}</ul>
      </details>
    </Panel>
  );
}

function ProteinInfo({ data }: { data: BioAnalysis }) {
  return (
    <Panel>
      <SectionTitle eyebrow="Protein Information" title={data.protein.name} />
      <div className="grid gap-3 sm:grid-cols-2">
        <Metric icon={<Microscope size={16} />} label="Length" value={`${data.protein.length} aa`} />
        <Metric icon={<Network size={16} />} label="Family" value={data.protein.family} />
      </div>
      <p className="mt-5 text-sm text-muted">Subcellular location: {data.protein.subcellularLocation}</p>
      <div className="mt-5 space-y-3">
        {data.protein.domains.map((domain) => (
          <div key={domain.name}>
            <div className="mb-1 flex justify-between text-xs text-muted"><span>{domain.name}</span><span>{domain.start}-{domain.end}</span></div>
            <div className="h-2 rounded-full bg-white/[0.06]">
              <div className="h-2 rounded-full bg-gradient-to-r from-blue via-cyan to-violet" style={{ width: `${Math.min(100, (domain.end / data.protein.length) * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function DiseaseTimeline({ data }: { data: BioAnalysis }) {
  return (
    <Panel>
      <SectionTitle eyebrow="Disease Associations" title="Clinical evidence timeline" />
      <div className="space-y-4">
        {data.diseases.map((disease) => (
          <div key={disease.name} className="relative border-l border-line pl-5">
            <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-danger shadow-[0_0_20px_rgba(239,68,68,.6)]" />
            <div className="rounded-[8px] border border-line bg-white/[0.03] p-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-medium">{disease.name}</h3>
                <Badge tone={disease.severity === "critical" ? "red" : "violet"}>{Math.round(disease.confidence * 100)}%</Badge>
              </div>
              <p className="mt-2 text-sm text-muted">{disease.description}</p>
              <p className="mt-3 font-mono text-xs text-cyan">{disease.evidence}</p>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function StructureAndPathway({ data }: { data: BioAnalysis }) {
  return (
    <Panel>
      <SectionTitle eyebrow="Structure Viewer" title="Mutation in protein context" />
      <ProteinViewer position={data.overview.proteinPosition} structureUrl={data.protein.structureUrl} />
      <div className="mt-5 rounded-[8px] border border-line bg-white/[0.03] p-4">
        <div className="mb-4 flex items-center gap-2 text-sm font-medium"><Network size={16} className="text-cyan" /> Pathway Visualization</div>
        <div className="flex flex-wrap items-center gap-2">
          {data.pathway.map((node, index) => (
            <span key={node.id} className="flex items-center gap-2">
              <span className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-2 text-xs">{node.label}</span>
              {index < data.pathway.length - 1 && <span className="text-muted">→</span>}
            </span>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function ResearchPapers({ data }: { data: BioAnalysis }) {
  return (
    <Panel>
      <SectionTitle eyebrow="Research Papers" title="PubMed-style evidence" />
      <div className="space-y-4">
        {data.papers.map((paper) => (
          <article key={paper.title} className="rounded-[8px] border border-line bg-white/[0.03] p-4 transition hover:border-cyan/35">
            <div className="flex items-start gap-3">
              <BookOpen className="mt-1 text-cyan" size={17} />
              <div>
                <h3 className="font-medium leading-6">{paper.title}</h3>
                <p className="mt-1 text-xs text-muted">{paper.authors.join(", ")} · {paper.journal} · {paper.year}</p>
                <p className="mt-3 line-clamp-2 text-sm text-muted">{paper.abstract}</p>
              </div>
              <Badge tone="green">{Math.round(paper.relevance * 100)}%</Badge>
            </div>
          </article>
        ))}
      </div>
    </Panel>
  );
}


function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-[8px] border border-line bg-white/[0.03] p-4">
      <div className="mb-2 flex items-center gap-2 text-muted">{icon}<span className="text-xs">{label}</span></div>
      <div className="font-mono text-sm text-text">{value}</div>
    </div>
  );
}
