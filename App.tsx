
import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Instagram,
  Linkedin,
  Youtube,
  Download,
  ArrowUpRight,
  Play,
  ExternalLink,
  Palette,
} from "lucide-react";
import { PROFILE, CATEGORIES, PROJECTS } from './constants';
import { Category } from './types';
import { filterProjects, buttonVariants } from './utils';
import { Card, CardContent, CardHeader, CardTitle } from "./components/Card";
import { Badge } from "./components/Badge";
import { Input } from "./components/Input";

// ---------- UI HELPERS ---------- //
const Section: React.FC<React.PropsWithChildren<{ id?: string; className?: string }>> = ({ id, className, children }) => (
  <section id={id} className={`py-20 ${className ?? ""}`}>{children}</section>
);

const Container: React.FC<React.PropsWithChildren<{ className?: string }>> = ({ children, className }) => (
  <div className={`mx-auto max-w-7xl px-6 ${className ?? ""}`}>{children}</div>
);

const Title: React.FC<React.PropsWithChildren<{ kicker?: string; center?: boolean }>> = ({ kicker, children, center }) => (
  <div className={center ? "text-center" : "text-left"}>
    {kicker && (
      <div className="mb-2 inline-block rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-600">
        {kicker}
      </div>
    )}
    <h2 className="text-3xl font-bold tracking-tight text-rose-900 sm:text-4xl">{children}</h2>
  </div>
);

const IconLink: React.FC<{ href: string; icon: React.ReactNode; label: string }> = ({ href, icon, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    className="text-rose-500 hover:text-rose-700 transition-colors"
  >
    {icon}
  </a>
);

// ---------- MAIN COMPONENT ---------- //
export default function App() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Category>("All");

  const visible = useMemo(() => filterProjects(PROJECTS, filter, query), [query, filter]);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    }
  }, []);

  return (
    <div className="min-h-screen bg-rose-50/50 text-rose-900 bg-[radial-gradient(35rem_35rem_at_120%_-10%,#fecdd3,transparent),radial-gradient(35rem_35rem_at_-20%_0%,#ffe4e6,transparent)]">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/40 border-b border-rose-100">
        <Container className="flex h-16 items-center justify-between">
          <a href="#home" className="font-bold text-rose-700">Aya<span className="text-rose-500">.anim</span></a>
          <nav className="hidden gap-6 sm:flex">
            {[
              { href: "#work", label: "Work" },
              { href: "#skills", label: "Skills" },
              { href: "#about", label: "About" },
              { href: "#contact", label: "Contact" },
            ].map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-medium text-rose-700/80 hover:text-rose-700">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={PROFILE.socials.cv} download className={buttonVariants({ variant: 'primary' })}>
              <Download className="mr-2 h-4 w-4" /> CV
            </a>
            <a href="#contact" className={buttonVariants({ variant: 'outline' })}>
              <Mail className="mr-2 h-4 w-4" />Hire me
            </a>
          </div>
        </Container>
      </header>

      <main>
        {/* Hero */}
        <Section id="home" className="pt-16">
          <Container className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-4xl font-extrabold tracking-tight text-rose-900 sm:text-5xl"
              >
                {PROFILE.name}
              </motion.h1>
              <p className="mt-4 text-lg text-rose-800/80">
                {PROFILE.tagline}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#work" className={buttonVariants({ variant: 'primary', size: 'lg'})}>
                  View Work <ArrowUpRight className="ml-2 h-4 w-4"/>
                </a>
                <a href={PROFILE.socials.reel} target="_blank" rel="noreferrer" className={buttonVariants({ variant: 'outline', size: 'lg'})}>
                  <Play className="mr-2 h-4 w-4"/> Watch Reel
                </a>
              </div>
              <div className="mt-8 flex items-center gap-3 text-rose-700/80">
                <span className="text-sm">{PROFILE.location}</span>
                <span className="text-rose-300">•</span>
                <a className="text-sm underline decoration-rose-300 underline-offset-4 hover:text-rose-700" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              </div>
              <div className="mt-6 flex gap-4">
                {/* Behance uses Palette icon to avoid non-existent lucide brand icon */}
                <IconLink href={PROFILE.socials.behance} icon={<Palette className="h-5 w-5"/>} label="Behance"/>
                <IconLink href={PROFILE.socials.instagram} icon={<Instagram className="h-5 w-5"/>} label="Instagram"/>
                <IconLink href={PROFILE.socials.linkedin} icon={<Linkedin className="h-5 w-5"/>} label="LinkedIn"/>
                <IconLink href={PROFILE.socials.youtube} icon={<Youtube className="h-5 w-5"/>} label="YouTube"/>
              </div>
            </div>

            {/* Reel Embed / Feature Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="w-full"
            >
              <Card className="overflow-hidden border-rose-200 bg-white/70 shadow-lg shadow-rose-200/50">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-rose-900">
                    Featured Reel
                    <a href={PROFILE.socials.reel} target="_blank" rel="noreferrer" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                      Open <ExternalLink className="ml-2 h-4 w-4"/>
                    </a>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video w-full overflow-hidden rounded-xl border border-rose-100">
                    <iframe
                      className="h-full w-full"
                      src={PROFILE.socials.reel}
                      title="Showreel"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </Container>
        </Section>

        {/* Work */}
        <Section id="work" className="bg-white/60">
          <Container>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <Title kicker="Portfolio" >Selected Work</Title>
              <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => setFilter(c)}
                      className={`flex-shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                        filter === c
                          ? "border-rose-300 bg-rose-600 text-white"
                          : "border-rose-200 bg-white text-rose-700 hover:bg-rose-50"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <Input
                  placeholder="Search title or tools…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="md:w-72"
                />
              </div>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((p, i) => (
                <motion.a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  key={p.title + i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="group block overflow-hidden rounded-2xl border border-rose-200 bg-white shadow-sm hover:shadow-lg hover:shadow-rose-200/50 transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={p.cover}
                      alt={p.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold text-rose-900">{p.title}</h3>
                      <Badge>{p.category}</Badge>
                    </div>
                    <p className="mt-2 line-clamp-1 text-sm text-rose-800/80">{p.tools.join(" · ")}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </Container>
        </Section>
      </main>
    </div>
  );
}
