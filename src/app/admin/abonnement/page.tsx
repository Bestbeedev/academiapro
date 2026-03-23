"use client";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/index";
import { CreditCard, Download, ArrowUpRight, CheckCircle2, XCircle, Users, FileText, Key, Bell } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";

const PLAN = {
  name: "Pro",
  price: 29,
  currency: "€",
  period: "mois",
  expires_at: "2024-03-01",
  limits: { students: 5000, sessions: 999, api_calls: 1000 },
  usage: { students: 1247, sessions: 8, api_calls_this_month: 2341 },
  features: [
    { label: "Espace étudiant", included: true },
    { label: "Export PDF", included: true },
    { label: "Portail public", included: true },
    { label: "Notifications email", included: true },
    { label: "Notifications SMS", included: false },
    { label: "API REST", included: true },
    { label: "Webhooks", included: true },
    { label: "Support prioritaire", included: true },
    { label: "SLA 99.5%", included: true },
  ],
};

const INVOICES = [
  { id: "inv_001", date: "2024-01-01", amount: 29, status: "payé", period: "Janvier 2024" },
  { id: "inv_002", date: "2023-12-01", amount: 29, status: "payé", period: "Décembre 2023" },
  { id: "inv_003", date: "2023-11-01", amount: 29, status: "payé", period: "Novembre 2023" },
];

export default function AbonnementPage() {
  const studentPct = Math.round((PLAN.usage.students / PLAN.limits.students) * 100);
  const apiPct = Math.round((PLAN.usage.api_calls_this_month / PLAN.limits.api_calls) * 100);

  return (
    <div className="space-y-6">
      <PageHeader title="Abonnement & facturation" description="Gérez votre plan et consultez vos factures">
      </PageHeader>

      {/* Current plan */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 border-primary/30">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-display font-bold text-xl">Plan {PLAN.name}</h3>
                  <Badge variant="success">Actif</Badge>
                </div>
                <p className="text-muted-foreground text-sm">Renouvellement le {formatDate(PLAN.expires_at)}</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-display font-bold">{PLAN.price}{PLAN.currency}</p>
                <p className="text-xs text-muted-foreground">/{PLAN.period}</p>
              </div>
            </div>

            {/* Usage */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="flex items-center gap-1.5 text-muted-foreground"><Users className="h-3.5 w-3.5" />Étudiants</span>
                  <span className="font-medium">{PLAN.usage.students.toLocaleString()} / {PLAN.limits.students.toLocaleString()}</span>
                </div>
                <Progress value={studentPct} className={studentPct > 80 ? "[&>div]:bg-warning" : ""} />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="flex items-center gap-1.5 text-muted-foreground"><Key className="h-3.5 w-3.5" />Appels API ce mois</span>
                  <span className="font-medium">{PLAN.usage.api_calls_this_month.toLocaleString()} / {PLAN.limits.api_calls.toLocaleString()}/h</span>
                </div>
                <Progress value={apiPct} className={apiPct > 80 ? "[&>div]:bg-warning" : ""} />
              </div>
            </div>

            <div className="flex gap-3 mt-5">
              <Button onClick={() => toast.info("Redirection vers le paiement...")}>
                <ArrowUpRight className="h-4 w-4" />
                Passer à Enterprise
              </Button>
              <Button variant="outline" onClick={() => toast.info("Contacter le commercial...")}>
                Nous contacter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Fonctionnalités incluses</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {PLAN.features.map(feat => (
              <div key={feat.label} className="flex items-center gap-2.5">
                {feat.included
                  ? <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0" />
                  : <XCircle className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                }
                <span className={`text-sm ${feat.included ? "" : "text-muted-foreground line-through"}`}>{feat.label}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Invoices */}
      <Card>
        <CardHeader>
          <CardTitle>Historique des factures</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                {["Période", "Date", "Montant", "Statut", ""].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {INVOICES.map(inv => (
                <tr key={inv.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 font-medium">{inv.period}</td>
                  <td className="px-4 py-3 text-muted-foreground">{formatDate(inv.date)}</td>
                  <td className="px-4 py-3 font-semibold">{inv.amount}€</td>
                  <td className="px-4 py-3">
                    <Badge variant="success" className="text-xs">{inv.status}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Button variant="ghost" size="sm" onClick={() => toast.success("Facture téléchargée")}>
                      <Download className="h-3.5 w-3.5" />
                      PDF
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
