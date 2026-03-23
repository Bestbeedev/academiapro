"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { cn } from "@/lib/utils";
import {
  BookMarked, CheckCircle2, ArrowRight, Globe, Shield, Zap,
  Bell, FileText, BarChart3, Upload, Users, Building2,
  Star, ChevronDown, Menu, X, QrCode, Smartphone,
  TrendingUp, Clock, Download,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Fonctionnalités", href: "#features" },
  { label: "Comment ça marche", href: "#how" },
  { label: "Tarifs", href: "#pricing" },
  { label: "Témoignages", href: "#testimonials" },
];

const FEATURES = [
  {
    icon: Upload,
    title: "Import instantané",
    desc: "Importez vos résultats via CSV, Excel ou API. Notre système valide chaque ligne et vous signale les erreurs avant la publication.",
    color: "text-primary bg-primary/10",
  },
  {
    icon: FileText,
    title: "PV au format officiel",
    desc: "Générez des procès-verbaux identiques aux PV physiques : colonnes CC/DS/Moy, cellules rouges pour les échecs, en-tête officielle.",
    color: "text-blue-500 bg-blue-500/10",
  },
  {
    icon: Bell,
    title: "Notifications instantanées",
    desc: "Notifiez automatiquement vos étudiants par email ou SMS dès la publication des résultats. Plus besoin de se déplacer.",
    color: "text-warning bg-warning/10",
  },
  {
    icon: Shield,
    title: "QR code anti-fraude",
    desc: "Chaque relevé de notes contient un QR code unique vérifiable en ligne. L'authenticité de chaque document est garantie.",
    color: "text-success bg-success/10",
  },
  {
    icon: Globe,
    title: "Portail public",
    desc: "Partagez un lien public pour que n'importe qui consulte le PV sans connexion. Configurez une date d'expiration.",
    color: "text-purple-500 bg-purple-500/10",
  },
  {
    icon: BarChart3,
    title: "Rapports & statistiques",
    desc: "Taux de réussite, comparaisons inter-sessions, export Excel. Pilotez vos résultats avec des données précises.",
    color: "text-pink-500 bg-pink-500/10",
  },
  {
    icon: Zap,
    title: "API REST complète",
    desc: "Intégrez AcademiaPro à votre système d'information existant via notre API documentée. Webhooks disponibles.",
    color: "text-orange-500 bg-orange-500/10",
  },
  {
    icon: Smartphone,
    title: "100% responsive",
    desc: "Les étudiants consultent leurs résultats depuis leur téléphone. Interface optimisée pour mobile, tablette et bureau.",
    color: "text-teal-500 bg-teal-500/10",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Configurez votre université",
    desc: "Ajoutez vos filières, unités d'enseignement, matières et coefficients. Importez vos étudiants en masse via CSV.",
  },
  {
    num: "02",
    title: "Importez les résultats",
    desc: "Glissez-déposez votre fichier CSV ou Excel. Notre système mappe les colonnes et valide chaque entrée avant import.",
  },
  {
    num: "03",
    title: "Générez et publiez le PV",
    desc: "Prévisualisez le procès-verbal officiel, ajustez si besoin, puis publiez en un clic.",
  },
  {
    num: "04",
    title: "Les étudiants sont notifiés",
    desc: "Email et SMS automatiques à la publication. Chaque étudiant accède à ses résultats depuis son espace personnel.",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: "Gratuit",
    period: "",
    desc: "Pour découvrir la plateforme",
    features: [
      "Jusqu'à 500 étudiants",
      "10 sessions par an",
      "5 filières",
      "Espace étudiant",
      "Export PDF",
      "Support email",
    ],
    notIncluded: ["Portail public", "Notifications", "API REST"],
    cta: "Commencer gratuitement",
    featured: false,
  },
  {
    name: "Pro",
    price: "29€",
    period: "/ mois",
    desc: "Pour les établissements en croissance",
    features: [
      "Jusqu'à 5 000 étudiants",
      "Sessions illimitées",
      "Filières illimitées",
      "Espace étudiant",
      "Export PDF + QR code",
      "Portail public",
      "Notifications email",
      "API REST (1 000 appels/h)",
      "Webhooks",
      "Support prioritaire",
    ],
    notIncluded: [],
    cta: "Démarrer l'essai gratuit",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Sur devis",
    period: "",
    desc: "Pour les grands établissements",
    features: [
      "Étudiants illimités",
      "Tout du plan Pro",
      "Notifications SMS incluses",
      "API 10 000 appels/h",
      "Sous-domaine personnalisé",
      "SLA 99.9%",
      "Support dédié",
      "Onboarding accompagné",
    ],
    notIncluded: [],
    cta: "Nous contacter",
    featured: false,
  },
];

const TESTIMONIALS = [
  {
    quote: "AcademiaPro a transformé notre façon de publier les résultats. Nos 2 400 étudiants reçoivent maintenant une notification SMS dès la publication. Fini les attroupements devant les panneaux d'affichage.",
    author: "Dr. Koffi Mensah",
    role: "Directeur des Études",
    university: "Université de Cotonou",
    country: "Bénin",
    rating: 5,
  },
  {
    quote: "L'import CSV est bluffant de simplicité. On importe les résultats de notre logiciel de scolarité en moins de 5 minutes, et le PV est généré automatiquement dans le bon format.",
    author: "Mme Fatoumata Diallo",
    role: "Chef du Secrétariat",
    university: "UCAD",
    country: "Sénégal",
    rating: 5,
  },
  {
    quote: "Le QR code sur chaque relevé de notes a mis fin aux falsifications. Employeurs et ambassades peuvent vérifier l'authenticité de nos documents en quelques secondes.",
    author: "Pr. Jean-Baptiste Kouamé",
    role: "Doyen de la Faculté",
    university: "INP-HB",
    country: "Côte d'Ivoire",
    rating: 5,
  },
];

const STATS = [
  { value: "43+", label: "Universités" },
  { value: "48K+", label: "Étudiants" },
  { value: "1 200+", label: "PV publiés" },
  { value: "12", label: "Pays" },
];

export default function LandingPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* ── NAVBAR ───────────────────────────────────── */}
      <header className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur border-b border-border shadow-sm"
          : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center shadow-sm">
              <BookMarked className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">
              Academia<span className="text-primary">Pro</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(l => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Connexion</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/login">
                Démarrer gratuitement
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-background/95 backdrop-blur px-4 py-4 space-y-2">
            {NAV_LINKS.map(l => (
              <a
                key={l.label}
                href={l.href}
                className="flex items-center py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <Button variant="outline" asChild className="w-full">
                <Link href="/login">Connexion</Link>
              </Button>
              <Button asChild className="w-full">
                <Link href="/login">Commencer gratuitement</Link>
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute top-20 right-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 gap-2 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            Disponible en Afrique francophone
          </Badge>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6 text-balance">
            Publiez vos résultats
            <br />
            <span className="text-primary">universitaires en ligne</span>
          </h1>

          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance leading-relaxed">
            Numérisez vos PV de délibération, notifiez vos étudiants par SMS et email, 
            et sécurisez chaque relevé avec un QR code d'authenticité. 
            Fini les files d'attente devant les panneaux.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <Button size="lg" asChild className="w-full sm:w-auto px-8">
              <Link href="/login">
                Commencer gratuitement
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto px-8">
              <a href="#how">
                Voir comment ça marche
                <ChevronDown className="h-5 w-5" />
              </a>
            </Button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            {[
              { icon: Shield, label: "Données sécurisées RGPD" },
              { icon: Clock, label: "Mise en ligne en 5 minutes" },
              { icon: Globe, label: "Accessible depuis mobile" },
              { icon: Download, label: "Essai gratuit sans CB" },
            ].map(b => (
              <div key={b.label} className="flex items-center gap-1.5">
                <b.icon className="h-3.5 w-3.5 text-primary" />
                {b.label}
              </div>
            ))}
          </div>
        </div>

        {/* Hero mockup */}
        <div className="max-w-5xl mx-auto mt-16">
          <div className="rounded-2xl border border-border shadow-2xl overflow-hidden bg-card">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/50">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-destructive/50" />
                <div className="h-3 w-3 rounded-full bg-warning/50" />
                <div className="h-3 w-3 rounded-full bg-success/50" />
              </div>
              <div className="flex-1 mx-4">
                <div className="h-6 rounded bg-background border border-border flex items-center px-3">
                  <span className="text-xs text-muted-foreground">academiapro.com/admin/pv</span>
                </div>
              </div>
            </div>

            {/* PV Preview */}
            <div className="p-6 bg-background overflow-x-auto">
              <div className="text-center mb-4">
                <p className="text-xs font-bold uppercase tracking-widest text-foreground">PROCÈS-VERBAL DE DÉLIBÉRATION</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Session Normale — Semestre 1 — Année 2023-2024 · SIL1</p>
              </div>
              <table className="w-full text-[10px] border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    {["N°", "Matricule", "Nom & Prénoms", "Analyse 1\nCC|DS|Moy", "Algèbre\nCC|DS|Moy", "Algo.\nCC|DS|Moy", "Anglais\nDS|Moy", "Moy/Gén", "Statut"].map((h, i) => (
                      <th key={i} className="border border-primary/30 px-2 py-1.5 text-center whitespace-pre-line font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { no: 1, mat: "23INF001", nom: "ADOMOU Kossi Éric", grades: [13, 11, 12, 15, 14, 14.5, null, 11, 9, 7, 11.44, "admis"] },
                    { no: 2, mat: "23INF002", nom: "AGOSSOU Afi Mariette", grades: [16, 15, 15.5, 14, 16, 15, null, 18, 14, 14, 15.54, "admis"] },
                    { no: 3, mat: "23INF003", nom: "BELLO Ismaïl", grades: [5, 4, 4.5, 8, 6, 7, null, 9, 7, 5.5, 6.82, "ajourné"] },
                    { no: 4, mat: "23INF004", nom: "CHABI Dossou", grades: [11, 10, 10.5, 12, 11, 11.5, null, 8, 11, 8.5, 10.44, "admis"] },
                  ].map((row, ri) => (
                    <tr key={ri} className={ri % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                      <td className="border border-border px-2 py-1.5 text-center text-muted-foreground">{row.no}</td>
                      <td className="border border-border px-2 py-1.5 font-mono">{row.mat}</td>
                      <td className="border border-border px-2 py-1.5 font-medium whitespace-nowrap">{row.nom}</td>
                      {row.grades.slice(0, 9).map((g, gi) => (
                        <td
                          key={gi}
                          className={cn(
                            "border border-border px-2 py-1.5 text-center",
                            g !== null && Number(g) < (gi % 3 === 2 ? 7 : 5) && "bg-destructive/15 text-destructive font-semibold"
                          )}
                        >
                          {g === null ? "—" : String(g)}
                        </td>
                      ))}
                      <td className={cn("border border-border px-2 py-1.5 text-center font-bold",
                        Number(row.grades[10]) < 10 ? "bg-destructive/15 text-destructive" : ""
                      )}>
                        {row.grades[10]}
                      </td>
                      <td className="border border-border px-2 py-1.5 text-center">
                        <span className={cn("px-1.5 py-0.5 rounded-full text-[9px] font-semibold",
                          row.grades[11] === "admis" ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"
                        )}>
                          {row.grades[11] === "admis" ? "Admis" : "Ajourné"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex justify-end mt-3 gap-2">
                <span className="text-[10px] bg-success/10 text-success px-2 py-1 rounded">3 Admis</span>
                <span className="text-[10px] bg-destructive/10 text-destructive px-2 py-1 rounded">1 Ajourné</span>
                <span className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded">Taux : 75%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────── */}
      <section className="py-12 border-y border-border bg-muted/20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-display font-bold text-primary">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────── */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Fonctionnalités</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-4">
              Tout ce dont votre université a besoin
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              De l'import des résultats à la consultation par les étudiants, AcademiaPro couvre l'intégralité du processus de publication.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map(f => (
              <div
                key={f.title}
                className="group p-5 rounded-2xl border border-border bg-card hover:shadow-md hover:border-primary/30 transition-all duration-200"
              >
                <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center mb-4", f.color)}>
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-semibold text-sm mb-2">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────── */}
      <section id="how" className="py-24 px-4 bg-muted/20 border-y border-border">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Comment ça marche</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-4">
              Opérationnel en 15 minutes
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Pas de formation longue, pas de migration complexe. Configurez votre université et publiez votre premier PV le jour même.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <div key={step.num} className="relative">
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-border -translate-x-3 z-0" />
                )}
                <div className="relative z-10">
                  <div className="h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                    <span className="font-display font-bold text-2xl text-primary">{step.num}</span>
                  </div>
                  <h3 className="font-display font-semibold text-sm mb-2">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────── */}
      <section id="pricing" className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Tarifs</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-4">
              Des prix adaptés à votre taille
            </h2>
            <p className="text-muted-foreground">
              Commencez gratuitement. Évoluez à votre rythme.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map(plan => (
              <div
                key={plan.name}
                className={cn(
                  "rounded-2xl border p-6 flex flex-col",
                  plan.featured
                    ? "border-primary bg-primary/5 shadow-xl shadow-primary/10 relative"
                    : "border-border bg-card"
                )}
              >
                {plan.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <Badge className="px-4 py-1 shadow-sm">Le plus populaire</Badge>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="font-display font-bold text-lg mb-1">{plan.name}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{plan.desc}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-display font-bold">{plan.price}</span>
                    {plan.period && <span className="text-sm text-muted-foreground">{plan.period}</span>}
                  </div>
                </div>

                <ul className="space-y-2.5 flex-1 mb-6">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                  {plan.notIncluded.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground line-through">
                      <CheckCircle2 className="h-4 w-4 text-muted-foreground/30 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.featured ? "default" : "outline"}
                  className="w-full"
                  asChild
                >
                  <Link href="/login">
                    {plan.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────── */}
      <section id="testimonials" className="py-24 px-4 bg-muted/20 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Témoignages</Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-4">
              Ils font confiance à AcademiaPro
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.author} className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-4">
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 pt-2 border-t border-border">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-display font-bold text-primary">
                      {t.author.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.author}</p>
                    <p className="text-xs text-muted-foreground">{t.role} · {t.university}</p>
                    <p className="text-xs text-muted-foreground">{t.country}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="rounded-3xl bg-primary p-12 text-primary-foreground relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent" />
            <div className="relative">
              <Badge className="bg-white/20 text-white border-white/30 mb-6">Prêt à démarrer ?</Badge>
              <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4 text-balance">
                Numérisez vos résultats dès aujourd'hui
              </h2>
              <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
                Rejoignez les 43 universités africaines qui ont déjà modernisé leur publication de résultats.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button size="lg" variant="secondary" asChild className="px-8">
                  <Link href="/login">
                    Démarrer gratuitement
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8" asChild>
                  <a href="mailto:contact@academiapro.com">
                    Nous contacter
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────── */}
      <footer className="border-t border-border bg-muted/20 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-3">
                <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center">
                  <BookMarked className="h-3.5 w-3.5 text-primary-foreground" />
                </div>
                <span className="font-display font-bold text-foreground">AcademiaPro</span>
              </Link>
              <p className="text-xs text-muted-foreground leading-relaxed">
                La plateforme de publication des résultats universitaires pour l'Afrique.
              </p>
            </div>

            {[
              { title: "Produit", links: ["Fonctionnalités", "Tarifs", "API", "Changelog"] },
              { title: "Ressources", links: ["Documentation", "Guide démarrage", "Format CSV", "Support"] },
              { title: "Légal", links: ["Mentions légales", "Confidentialité", "CGU", "RGPD"] },
            ].map(col => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">{col.title}</p>
                <ul className="space-y-2">
                  {col.links.map(l => (
                    <li key={l}>
                      <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} AcademiaPro. Tous droits réservés.
            </p>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <span className="text-xs text-muted-foreground">Changer le thème</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
