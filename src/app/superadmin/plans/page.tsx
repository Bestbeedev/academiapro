"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
  Label, Switch, Tabs, TabsList, TabsTrigger, TabsContent,
} from "@/components/ui/index";
import { Plus, Edit, Users, Building2, CheckCircle2, XCircle } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

const PLANS = [
  {
    id: "p1", name: "Starter", price_monthly: 0, price_yearly: 0, is_active: true,
    limits: { students: 500, sessions: 10, filieres: 5, api_calls_per_hour: 0 },
    features: { portail_public: false, notifications_email: false, notifications_sms: false, api: false, webhooks: false, custom_domain: false },
    universities: 12,
  },
  {
    id: "p2", name: "Pro", price_monthly: 29, price_yearly: 290, is_active: true,
    limits: { students: 5000, sessions: 999, filieres: 999, api_calls_per_hour: 1000 },
    features: { portail_public: true, notifications_email: true, notifications_sms: false, api: true, webhooks: true, custom_domain: false },
    universities: 27,
  },
  {
    id: "p3", name: "Enterprise", price_monthly: 0, price_yearly: 0, is_active: true,
    limits: { students: 999999, sessions: 999999, filieres: 999999, api_calls_per_hour: 10000 },
    features: { portail_public: true, notifications_email: true, notifications_sms: true, api: true, webhooks: true, custom_domain: true },
    universities: 4,
  },
];

const FEATURE_LABELS: Record<string, string> = {
  portail_public: "Portail public",
  notifications_email: "Notifications email",
  notifications_sms: "Notifications SMS",
  api: "API REST",
  webhooks: "Webhooks",
  custom_domain: "Sous-domaine perso",
};

export default function PlansPage() {
  const [showDialog, setShowDialog] = useState(false);
  const [form, setForm] = useState({
    name: "", price_monthly: "", price_yearly: "",
    students: "", sessions: "", api_calls: "",
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Plans & limites" description="Définissez les plans tarifaires et leurs fonctionnalités">
        <Button size="sm" onClick={() => setShowDialog(true)}>
          <Plus className="h-4 w-4" />
          Nouveau plan
        </Button>
      </PageHeader>

      {/* Plans grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PLANS.map(plan => (
          <Card key={plan.id} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{plan.name}</CardTitle>
                  <div className="mt-2">
                    {plan.price_monthly === 0 ? (
                      <span className="text-2xl font-display font-bold">
                        {plan.name === "Enterprise" ? "Sur devis" : "Gratuit"}
                      </span>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-display font-bold">{plan.price_monthly}€</span>
                        <span className="text-xs text-muted-foreground">/mois</span>
                      </div>
                    )}
                    {plan.price_yearly > 0 && (
                      <p className="text-xs text-success mt-0.5">{plan.price_yearly}€/an (économisez {Math.round((1 - plan.price_yearly / (plan.price_monthly * 12)) * 100)}%)</p>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Badge variant="success" className="text-[10px]">Actif</Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Building2 className="h-3 w-3" />
                    {plan.universities} univ.
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Limits */}
              <div className="space-y-2 pb-3 border-b border-border">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Limites</p>
                {[
                  { label: "Étudiants max", value: plan.limits.students >= 999999 ? "Illimité" : plan.limits.students.toLocaleString() },
                  { label: "Sessions/an", value: plan.limits.sessions >= 999 ? "Illimitées" : plan.limits.sessions.toString() },
                  { label: "Filières", value: plan.limits.filieres >= 999 ? "Illimitées" : plan.limits.filieres.toString() },
                  { label: "API appels/h", value: plan.limits.api_calls_per_hour === 0 ? "—" : plan.limits.api_calls_per_hour.toLocaleString() },
                ].map(l => (
                  <div key={l.label} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{l.label}</span>
                    <span className="font-medium">{l.value}</span>
                  </div>
                ))}
              </div>

              {/* Features */}
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Fonctionnalités</p>
                {Object.entries(plan.features).map(([key, val]) => (
                  <div key={key} className="flex items-center gap-2 text-xs">
                    {val
                      ? <CheckCircle2 className="h-3.5 w-3.5 text-success flex-shrink-0" />
                      : <XCircle className="h-3.5 w-3.5 text-muted-foreground/40 flex-shrink-0" />
                    }
                    <span className={val ? "" : "text-muted-foreground line-through"}>
                      {FEATURE_LABELS[key]}
                    </span>
                  </div>
                ))}
              </div>

              <Button variant="outline" size="sm" className="w-full" onClick={() => toast.info("Modifier " + plan.name)}>
                <Edit className="h-4 w-4" />
                Modifier ce plan
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Coupons section */}
      <Card>
        <CardHeader>
          <CardTitle>Coupons de réduction</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="p-4">
            <Button variant="outline" size="sm" onClick={() => toast.info("Créer un coupon")}>
              <Plus className="h-4 w-4" />
              Créer un coupon
            </Button>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-b border-border bg-muted/30">
                {["Code", "Réduction", "Usage", "Expire le", "Statut"].map(h => (
                  <th key={h} className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { code: "AFRICA2024", discount: "50%", used: "3/10", expires: "2024-12-31", active: true },
                { code: "LAUNCH30", discount: "30%", used: "8/8", expires: "2024-03-01", active: false },
              ].map(c => (
                <tr key={c.code} className="hover:bg-muted/20">
                  <td className="px-4 py-3"><code className="font-mono font-semibold">{c.code}</code></td>
                  <td className="px-4 py-3">{c.discount}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.used}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.expires}</td>
                  <td className="px-4 py-3">
                    <Badge variant={c.active ? "success" : "muted"} className="text-xs">{c.active ? "Actif" : "Épuisé"}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Créer un plan tarifaire</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Nom du plan *</Label>
              <Input className="mt-1" placeholder="Pro Plus" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Prix mensuel (€)</Label>
                <Input className="mt-1" type="number" placeholder="29" value={form.price_monthly} onChange={e => setForm(f => ({ ...f, price_monthly: e.target.value }))} />
              </div>
              <div>
                <Label>Prix annuel (€)</Label>
                <Input className="mt-1" type="number" placeholder="290" value={form.price_yearly} onChange={e => setForm(f => ({ ...f, price_yearly: e.target.value }))} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Étudiants max</Label>
                <Input className="mt-1" type="number" placeholder="5000" value={form.students} onChange={e => setForm(f => ({ ...f, students: e.target.value }))} />
              </div>
              <div>
                <Label>Appels API/h</Label>
                <Input className="mt-1" type="number" placeholder="1000" value={form.api_calls} onChange={e => setForm(f => ({ ...f, api_calls: e.target.value }))} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>Annuler</Button>
            <Button onClick={() => { toast.success("Plan créé"); setShowDialog(false); }} disabled={!form.name}>
              Créer le plan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
