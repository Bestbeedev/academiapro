"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
  Label, Avatar, AvatarFallback, Separator,
} from "@/components/ui/index";
import { UserPlus, Mail, Shield, Clock, Trash2, Edit, ShieldCheck } from "lucide-react";
import { formatDate, formatDateTime, getInitials } from "@/lib/utils";
import { toast } from "sonner";

const ROLES = [
  { value: "super_admin_univ", label: "Super Admin", description: "Tous les droits — import, publication, paramètres, admins" },
  { value: "secretariat", label: "Secrétariat", description: "Import résultats et publication des PV uniquement" },
  { value: "lecteur", label: "Lecteur", description: "Consultation uniquement — aucune modification" },
];

const MOCK_ADMINS = [
  { id: "a1", full_name: "Dr. Koffi Mensah", email: "koffi.mensah@univ.bj", role: "super_admin_univ", is_active: true, last_login_at: "2024-01-20T10:30:00Z", invited_at: "2023-09-01" },
  { id: "a2", full_name: "Afi Dohounou", email: "afi.dohounou@univ.bj", role: "secretariat", is_active: true, last_login_at: "2024-01-19T14:00:00Z", invited_at: "2023-09-05" },
  { id: "a3", full_name: "Ismaïl Bello", email: "i.bello@univ.bj", role: "lecteur", is_active: true, last_login_at: "2024-01-15T09:00:00Z", invited_at: "2023-10-01" },
  { id: "a4", full_name: "Clarisse Agossou", email: "c.agossou@univ.bj", role: "secretariat", is_active: false, last_login_at: null, invited_at: "2023-11-01" },
];

const roleVariant: Record<string, "default" | "secondary" | "muted"> = {
  super_admin_univ: "default",
  secretariat: "secondary",
  lecteur: "muted",
};

export default function AdminsPage() {
  const [showInviteDialog, setShowInviteDialog] = useState(false);
  const [form, setForm] = useState({ email: "", full_name: "", role: "secretariat" });

  const handleInvite = () => {
    toast.success(`Invitation envoyée à ${form.email}`);
    setShowInviteDialog(false);
    setForm({ email: "", full_name: "", role: "secretariat" });
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Équipe admin" description="Gérez les accès et rôles des administrateurs de votre université">
        <Button size="sm" onClick={() => setShowInviteDialog(true)}>
          <UserPlus className="h-4 w-4" />
          Inviter un admin
        </Button>
      </PageHeader>

      {/* Role descriptions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {ROLES.map(role => (
          <Card key={role.value} className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <p className="text-sm font-semibold">{role.label}</p>
              <Badge variant={roleVariant[role.value]} className="text-[10px] ml-auto">
                {MOCK_ADMINS.filter(a => a.role === role.value).length}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{role.description}</p>
          </Card>
        ))}
      </div>

      {/* Admin list */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Membres ({MOCK_ADMINS.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {MOCK_ADMINS.map(admin => (
              <div key={admin.id} className={`flex items-center gap-4 px-6 py-4 hover:bg-muted/20 transition-colors ${!admin.is_active ? "opacity-60" : ""}`}>
                <Avatar className="h-10 w-10 flex-shrink-0">
                  <AvatarFallback className="text-sm">{getInitials(admin.full_name)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-medium text-sm">{admin.full_name}</p>
                    {!admin.is_active && <Badge variant="muted" className="text-[10px]">Inactif</Badge>}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{admin.email}</span>
                    {admin.last_login_at && (
                      <span className="flex items-center gap-1 hidden sm:flex"><Clock className="h-3 w-3" />
                        Connecté {formatDateTime(admin.last_login_at)}
                      </span>
                    )}
                  </div>
                </div>
                <Badge variant={roleVariant[admin.role] ?? "muted"} className="hidden sm:flex text-xs">
                  {ROLES.find(r => r.value === admin.role)?.label ?? admin.role}
                </Badge>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon-sm" onClick={() => toast.info("Modifier " + admin.full_name)}>
                    <Edit className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon-sm" onClick={() => toast.success("Accès révoqué")}>
                    <Trash2 className="h-3.5 w-3.5 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={showInviteDialog} onOpenChange={setShowInviteDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Inviter un administrateur</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Nom complet *</Label>
              <Input className="mt-1" placeholder="Prénom NOM" value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} />
            </div>
            <div>
              <Label>Adresse email *</Label>
              <Input className="mt-1" type="email" placeholder="admin@universite.bj" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div>
              <Label>Rôle *</Label>
              <div className="mt-1.5 space-y-2">
                {ROLES.map(role => (
                  <label key={role.value} className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${form.role === role.value ? "border-primary bg-primary/5" : "border-border hover:bg-muted/30"}`}>
                    <input type="radio" name="role" value={role.value} checked={form.role === role.value} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} className="mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">{role.label}</p>
                      <p className="text-xs text-muted-foreground">{role.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Un email d'invitation sera envoyé avec un lien d'activation valable 48h.</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowInviteDialog(false)}>Annuler</Button>
            <Button onClick={handleInvite} disabled={!form.email || !form.full_name}>
              <Mail className="h-4 w-4" />
              Envoyer l'invitation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
