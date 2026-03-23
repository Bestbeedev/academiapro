"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
  Label, Avatar, AvatarFallback,
} from "@/components/ui/index";
import {
  UserPlus, Upload, Search, Filter, Download, MoreHorizontal,
  Eye, KeyRound, UserX, Mail, Phone, RefreshCcw,
} from "lucide-react";
import { getInitials, formatDate } from "@/lib/utils";
import { toast } from "sonner";

const MOCK_STUDENTS = [
  { id: "1", matricule: "23INF001", full_name: "ADOMOU Kossi Éric", filiere: "SIL1", email: "adomou@email.com", phone: "+229 97000001", is_active: true, created_at: "2023-09-01" },
  { id: "2", matricule: "23INF002", full_name: "AGOSSOU Afi Mariette", filiere: "SIL1", email: "agossou@email.com", phone: "+229 97000002", is_active: true, created_at: "2023-09-01" },
  { id: "3", matricule: "23GB001", full_name: "BELLO Rachidath", filiere: "GB1", email: null, phone: "+229 97000003", is_active: true, created_at: "2023-09-02" },
  { id: "4", matricule: "22INF004", full_name: "CHABI Ismaïl Dossou", filiere: "SIL2", email: "chabi@email.com", phone: null, is_active: false, created_at: "2022-09-01" },
  { id: "5", matricule: "23GB002", full_name: "DOHOU Clarisse", filiere: "GB1", email: "dohou@email.com", phone: "+229 97000005", is_active: true, created_at: "2023-09-03" },
  { id: "6", matricule: "23INF003", full_name: "ELEGBE Yannick", filiere: "SIL1", email: "elegbe@email.com", phone: "+229 97000006", is_active: true, created_at: "2023-09-01" },
];

export default function EtudiantsPage() {
  const [search, setSearch] = useState("");
  const [filiereFilter, setFiliereFilter] = useState("all");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [form, setForm] = useState({ matricule: "", full_name: "", filiere: "", email: "", phone: "" });

  const filtered = MOCK_STUDENTS.filter((s) => {
    const matchSearch =
      s.full_name.toLowerCase().includes(search.toLowerCase()) ||
      s.matricule.toLowerCase().includes(search.toLowerCase());
    const matchFiliere = filiereFilter === "all" || s.filiere === filiereFilter;
    return matchSearch && matchFiliere;
  });

  const handleAdd = () => {
    toast.success(`Étudiant ${form.full_name} ajouté avec succès`);
    setShowAddDialog(false);
    setForm({ matricule: "", full_name: "", filiere: "", email: "", phone: "" });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Étudiants"
        description={`${MOCK_STUDENTS.length} étudiants enregistrés`}
      >
        <Button variant="outline" size="sm" asChild>
          <a href="/admin/import">
            <Upload className="h-4 w-4" />
            Import CSV
          </a>
        </Button>
        <Button size="sm" onClick={() => setShowAddDialog(true)}>
          <UserPlus className="h-4 w-4" />
          Ajouter
        </Button>
      </PageHeader>

      {/* Stats mini */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="text-2xl font-display font-bold">{MOCK_STUDENTS.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Actifs</p>
          <p className="text-2xl font-display font-bold text-success">{MOCK_STUDENTS.filter(s => s.is_active).length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Inactifs</p>
          <p className="text-2xl font-display font-bold text-muted-foreground">{MOCK_STUDENTS.filter(s => !s.is_active).length}</p>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher par nom ou matricule..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={filiereFilter} onValueChange={setFiliereFilter}>
          <SelectTrigger className="w-full sm:w-44">
            <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
            <SelectValue placeholder="Filière" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les filières</SelectItem>
            <SelectItem value="SIL1">SIL1</SelectItem>
            <SelectItem value="SIL2">SIL2</SelectItem>
            <SelectItem value="GB1">GB1</SelectItem>
            <SelectItem value="GB2">GB2</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4" />
          Exporter
        </Button>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">Étudiant</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">Matricule</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">Filière</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider hidden md:table-cell">Contact</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">Statut</th>
                  <th className="px-4 py-3 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((student) => (
                  <tr key={student.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8 flex-shrink-0">
                          <AvatarFallback className="text-xs">{getInitials(student.full_name)}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{student.full_name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <code className="text-xs bg-muted px-2 py-0.5 rounded font-mono">{student.matricule}</code>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className="text-xs">{student.filiere}</Badge>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="space-y-0.5">
                        {student.email && (
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Mail className="h-3 w-3" />
                            {student.email}
                          </div>
                        )}
                        {student.phone && (
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Phone className="h-3 w-3" />
                            {student.phone}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={student.is_active ? "success" : "muted"}>
                        {student.is_active ? "Actif" : "Inactif"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon-sm" title="Voir" onClick={() => toast.info(`Profil de ${student.full_name}`)}>
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon-sm" title="Réinitialiser code" onClick={() => toast.success("Code d'accès réinitialisé")}>
                          <KeyRound className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon-sm" title={student.is_active ? "Désactiver" : "Activer"} onClick={() => toast.success(`Étudiant ${student.is_active ? "désactivé" : "activé"}`)}>
                          <UserX className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <Users className="h-8 w-8 mx-auto mb-2 opacity-40" />
                <p className="text-sm">Aucun étudiant trouvé</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Add dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Ajouter un étudiant</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Matricule *</Label>
              <Input className="mt-1" placeholder="23INF001" value={form.matricule} onChange={e => setForm(f => ({ ...f, matricule: e.target.value }))} />
            </div>
            <div>
              <Label>Nom complet *</Label>
              <Input className="mt-1" placeholder="NOM Prénom" value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} />
            </div>
            <div>
              <Label>Filière *</Label>
              <Select value={form.filiere} onValueChange={v => setForm(f => ({ ...f, filiere: v }))}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Choisir une filière" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="SIL1">SIL1</SelectItem>
                  <SelectItem value="SIL2">SIL2</SelectItem>
                  <SelectItem value="GB1">GB1</SelectItem>
                  <SelectItem value="GB2">GB2</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Email</Label>
              <Input className="mt-1" type="email" placeholder="etudiant@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div>
              <Label>Téléphone</Label>
              <Input className="mt-1" placeholder="+229 97000000" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>Annuler</Button>
            <Button onClick={handleAdd} disabled={!form.matricule || !form.full_name || !form.filiere}>
              <UserPlus className="h-4 w-4" />
              Ajouter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
