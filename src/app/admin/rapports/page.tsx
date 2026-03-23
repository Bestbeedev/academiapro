"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/index";
import { Download, BarChart3, TrendingUp, PieChart, FileSpreadsheet, FileText, Filter } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart as RePieChart, Pie, Cell, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis,
} from "recharts";
import { toast } from "sonner";

const COLORS = ["hsl(221,83%,38%)", "hsl(0,72%,51%)", "hsl(36,90%,48%)", "hsl(145,63%,32%)", "hsl(280,60%,50%)"];

const filiereData = [
  { name: "SIL1", admis: 33, ajournes: 12, absents: 2, taux: 73 },
  { name: "SIL2", admis: 38, ajournes: 8, absents: 1, taux: 83 },
  { name: "GB1", admis: 41, ajournes: 11, absents: 0, taux: 79 },
  { name: "GB2", admis: 29, ajournes: 9, absents: 2, taux: 76 },
  { name: "INFO3", admis: 22, ajournes: 5, absents: 1, taux: 81 },
];

const sessionEvolution = [
  { session: "S1 22-23", sil1: 68, gb1: 72, info3: 75 },
  { session: "S2 22-23", sil1: 71, gb1: 74, info3: 78 },
  { session: "S1 23-24", sil1: 73, gb1: 79, info3: 81 },
];

const matiereStats = [
  { name: "Analyse 1", taux: 62, moyenne: 9.8 },
  { name: "Algèbre 1", taux: 71, moyenne: 10.4 },
  { name: "Algorithmique", taux: 68, moyenne: 10.1 },
  { name: "Initiation Info", taux: 84, moyenne: 12.2 },
  { name: "Anglais Tech.", taux: 89, moyenne: 13.1 },
];

const statutPie = [
  { name: "Admis", value: 163, color: "hsl(145,63%,32%)" },
  { name: "Ajournés", value: 45, color: "hsl(0,72%,51%)" },
  { name: "Absents", value: 6, color: "hsl(36,90%,48%)" },
  { name: "Dispensés", value: 2, color: "hsl(215,16%,47%)" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-border rounded-xl p-3 shadow-lg text-xs">
        <p className="font-medium mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>{p.name} : {p.value}{typeof p.value === "number" && p.name.includes("taux") ? "%" : ""}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function RapportsPage() {
  const [selectedYear, setSelectedYear] = useState("2023-24");
  const [selectedSession, setSelectedSession] = useState("all");

  const totalAdmis = filiereData.reduce((s, f) => s + f.admis, 0);
  const totalAjournes = filiereData.reduce((s, f) => s + f.ajournes, 0);
  const totalInscrits = totalAdmis + totalAjournes + filiereData.reduce((s, f) => s + f.absents, 0);
  const globalRate = ((totalAdmis / (totalAdmis + totalAjournes)) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <PageHeader title="Rapports & Exports" description="Analysez les performances et exportez vos données">
        <Select value={selectedYear} onValueChange={setSelectedYear}>
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2023-24">2023-2024</SelectItem>
            <SelectItem value="2022-23">2022-2023</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm" onClick={() => toast.success("Export Excel en cours...")}>
          <FileSpreadsheet className="h-4 w-4" />
          Export Excel
        </Button>
        <Button variant="outline" size="sm" onClick={() => toast.success("Export PDF en cours...")}>
          <FileText className="h-4 w-4" />
          Export PDF
        </Button>
      </PageHeader>

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total inscrits", value: totalInscrits, sub: "tous PV confondus" },
          { label: "Admis", value: totalAdmis, sub: "sur l'année", color: "text-success" },
          { label: "Ajournés", value: totalAjournes, sub: "sur l'année", color: "text-destructive" },
          { label: "Taux global", value: `${globalRate}%`, sub: "de réussite", color: "text-primary" },
        ].map(k => (
          <Card key={k.label} className="p-4">
            <p className="text-xs text-muted-foreground">{k.label}</p>
            <p className={`text-2xl font-display font-bold mt-1 ${k.color ?? ""}`}>{k.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{k.sub}</p>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="filieres">
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="filieres">Par filière</TabsTrigger>
          <TabsTrigger value="evolution">Évolution</TabsTrigger>
          <TabsTrigger value="matieres">Par matière</TabsTrigger>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
          <TabsTrigger value="exports">Exports rapides</TabsTrigger>
        </TabsList>

        {/* Filieres */}
        <TabsContent value="filieres" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Admis / Ajournés par filière</CardTitle>
              <CardDescription>Session Normale S1 2023-24</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={filiereData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar dataKey="admis" name="Admis" fill="hsl(145,63%,32%)" radius={[4, 4, 0, 0]} maxBarSize={36} />
                  <Bar dataKey="ajournes" name="Ajournés" fill="hsl(0,72%,51%)" radius={[4, 4, 0, 0]} maxBarSize={36} />
                  <Bar dataKey="absents" name="Absents" fill="hsl(36,90%,48%)" radius={[4, 4, 0, 0]} maxBarSize={36} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Taux de réussite par filière</CardTitle></CardHeader>
            <CardContent className="p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    {["Filière", "Inscrits", "Admis", "Ajournés", "Absents", "Taux"].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filiereData.map((f, i) => (
                    <tr key={f.name} className={i % 2 === 0 ? "" : "bg-muted/20"}>
                      <td className="px-4 py-3 font-medium">{f.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{f.admis + f.ajournes + f.absents}</td>
                      <td className="px-4 py-3 text-success font-medium">{f.admis}</td>
                      <td className="px-4 py-3 text-destructive">{f.ajournes}</td>
                      <td className="px-4 py-3 text-warning">{f.absents}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-muted rounded-full h-1.5">
                            <div className="bg-primary h-1.5 rounded-full" style={{ width: `${f.taux}%` }} />
                          </div>
                          <span className="text-xs font-medium w-8">{f.taux}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Evolution */}
        <TabsContent value="evolution" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Évolution du taux de réussite par session</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={sessionEvolution} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="session" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis domain={[50, 100]} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  {["sil1", "gb1", "info3"].map((key, i) => (
                    <Line key={key} type="monotone" dataKey={key} name={key.toUpperCase()} stroke={COLORS[i]} strokeWidth={2} dot={{ r: 4, fill: COLORS[i] }} activeDot={{ r: 5 }} />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Matieres */}
        <TabsContent value="matieres" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Performance par matière</CardTitle></CardHeader>
            <CardContent className="p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    {["Matière", "Taux de réussite", "Moyenne classe"].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {matiereStats.sort((a, b) => a.taux - b.taux).map((m, i) => (
                    <tr key={m.name} className={i % 2 === 0 ? "" : "bg-muted/20"}>
                      <td className="px-4 py-3 font-medium">{m.name}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-muted rounded-full h-1.5">
                            <div className={`h-1.5 rounded-full ${m.taux < 70 ? "bg-destructive" : m.taux < 80 ? "bg-warning" : "bg-success"}`} style={{ width: `${m.taux}%` }} />
                          </div>
                          <span className="text-xs font-medium">{m.taux}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`font-medium ${m.moyenne < 10 ? "text-destructive" : "text-foreground"}`}>{m.moyenne.toFixed(2)}/20</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Distribution */}
        <TabsContent value="distribution" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Distribution des statuts — toutes filières</CardTitle></CardHeader>
            <CardContent className="flex flex-col sm:flex-row items-center gap-8">
              <RePieChart width={220} height={220}>
                <Pie data={statutPie} cx={110} cy={110} innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                  {statutPie.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
              </RePieChart>
              <div className="space-y-3">
                {statutPie.map(s => (
                  <div key={s.name} className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full flex-shrink-0" style={{ background: s.color }} />
                    <span className="text-sm font-medium w-24">{s.name}</span>
                    <span className="text-sm text-muted-foreground">{s.value} étudiants</span>
                    <span className="text-xs text-muted-foreground">({((s.value / totalInscrits) * 100).toFixed(1)}%)</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Exports rapides */}
        <TabsContent value="exports" className="mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: "Liste des admis", desc: "Nom, matricule, filière, moyenne — tous PV publiés", format: "Excel" },
              { title: "Liste des ajournés", desc: "Avec les matières échouées et notes", format: "Excel" },
              { title: "Résultats complets", desc: "Toutes les notes par étudiant par matière", format: "Excel" },
              { title: "Rapport de session", desc: "Synthèse statistiques par filière et session", format: "PDF" },
              { title: "PV officiel", desc: "Format tableau pour impression officielle", format: "PDF" },
              { title: "Export étudiants", desc: "Liste complète avec contacts", format: "CSV" },
            ].map(exp => (
              <Card key={exp.title} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-sm">{exp.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{exp.desc}</p>
                    <span className="text-[10px] font-mono bg-muted px-1.5 py-0.5 rounded mt-1 inline-block">{exp.format}</span>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => toast.success(`Téléchargement de "${exp.title}" en cours...`)}>
                    <Download className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
