"use client";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Activity, CheckCircle2, AlertCircle, Clock, Zap, Server } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area,
} from "recharts";
import { formatDateTime } from "@/lib/utils";

const API_TRAFFIC = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}h`,
  calls: Math.floor(Math.random() * 500) + 50,
  errors: Math.floor(Math.random() * 15),
}));

const SERVICES = [
  { name: "API REST", status: "operational", latency: "45ms", uptime: "99.98%" },
  { name: "Base de données Supabase", status: "operational", latency: "12ms", uptime: "99.99%" },
  { name: "Stockage fichiers", status: "operational", latency: "89ms", uptime: "99.95%" },
  { name: "Emails (Resend)", status: "operational", latency: "320ms", uptime: "99.90%" },
  { name: "SMS (Africa's Talking)", status: "degraded", latency: "1200ms", uptime: "98.50%" },
];

const STATUS_CONFIG = {
  operational: { label: "Opérationnel", badge: "success" as const },
  degraded: { label: "Dégradé", badge: "warning" as const },
  down: { label: "Hors ligne", badge: "destructive" as const },
};

export default function MonitoringPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Monitoring" description="État des services et trafic API en temps réel">
        <Badge variant="success" className="gap-1.5">
          <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
          Tous les services principaux opérationnels
        </Badge>
      </PageHeader>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Appels API / 24h" value="12,847" icon={Zap} variant="primary" />
        <StatCard title="Taux d'erreur" value="0.8%" icon={AlertCircle} variant="success" />
        <StatCard title="Latence p95" value="145ms" icon={Clock} variant="default" />
        <StatCard title="Uptime global" value="99.94%" icon={Activity} variant="success" />
      </div>

      {/* Services status */}
      <Card>
        <CardHeader>
          <CardTitle>État des services</CardTitle>
          <CardDescription>Statut en temps réel de chaque composant</CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          {SERVICES.map(svc => {
            const config = STATUS_CONFIG[svc.status as keyof typeof STATUS_CONFIG];
            return (
              <div key={svc.name} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                <div className={`h-2 w-2 rounded-full flex-shrink-0 ${svc.status === "operational" ? "bg-success" : svc.status === "degraded" ? "bg-warning" : "bg-destructive"}`} />
                <span className="flex-1 text-sm font-medium">{svc.name}</span>
                <span className="text-xs text-muted-foreground">{svc.latency}</span>
                <span className="text-xs text-muted-foreground hidden sm:block">{svc.uptime}</span>
                <Badge variant={config.badge} className="text-[10px]">{config.label}</Badge>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* API Traffic chart */}
      <Card>
        <CardHeader>
          <CardTitle>Trafic API — dernières 24h</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={API_TRAFFIC} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="callsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(221, 83%, 38%)" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="hsl(221, 83%, 38%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} interval={3} />
              <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} />
              <Area type="monotone" dataKey="calls" name="Appels" stroke="hsl(221, 83%, 38%)" fill="url(#callsGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="errors" name="Erreurs" stroke="hsl(0, 72%, 51%)" fill="none" strokeWidth={1.5} strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recent errors */}
      <Card>
        <CardHeader><CardTitle>Erreurs récentes</CardTitle></CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                {["Heure", "Endpoint", "Code", "Université", "Message"].map(h => (
                  <th key={h} className="px-4 py-2.5 text-left font-medium text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { time: "2024-01-20T14:25:00Z", endpoint: "/api/v1/results/import", code: 422, univ: "UCAD", msg: "Matricule 99XYZ inconnu dans le système" },
                { time: "2024-01-20T12:10:00Z", endpoint: "/api/v1/pv/s999", code: 404, univ: "INP-HB", msg: "Session introuvable" },
                { time: "2024-01-20T09:05:00Z", endpoint: "/api/v1/results/import", code: 429, univ: "Univ. Cotonou", msg: "Rate limit dépassé (1000/h)" },
              ].map((err, i) => (
                <tr key={i} className="hover:bg-muted/20">
                  <td className="px-4 py-2.5 text-muted-foreground whitespace-nowrap">{formatDateTime(err.time)}</td>
                  <td className="px-4 py-2.5 font-mono text-primary">{err.endpoint}</td>
                  <td className="px-4 py-2.5"><span className="text-destructive font-bold">{err.code}</span></td>
                  <td className="px-4 py-2.5">{err.univ}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{err.msg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
