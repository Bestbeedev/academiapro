"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Label, Switch, Tabs, TabsList, TabsTrigger, TabsContent, Separator } from "@/components/ui/index";
import { Textarea } from "@/components/ui/index";
import { Save, Upload, Building2, Palette, Globe, Clock, Mail, Phone, Info } from "lucide-react";
import { toast } from "sonner";

export default function ParametresPage() {
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    name: "LCS — Les Cours Sonou",
    acronym: "LCS",
    country: "BJ",
    city: "Cotonou",
    website: "https://lescoursonou.com",
    contact_email: "scolarite@lescoursonou.com",
    contact_phone: "+229 21 31 56 70",
    primary_color: "#1B4F8A",
    language: "fr",
    timezone: "Africa/Porto-Novo",
    notif_email: true,
    notif_sms: false,
    public_portal: true,
    pv_header: "REPUBLIQUE DU BENIN\nLES COURS SONOU — SITE CALAVI\nEmail: contact@lescoursonou-university.org",
  });

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1200));
    setSaving(false);
    toast.success("Paramètres enregistrés avec succès");
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Paramètres" description="Configurez les informations et préférences de votre université">
        <Button onClick={handleSave} loading={saving}>
          <Save className="h-4 w-4" />
          Enregistrer
        </Button>
      </PageHeader>

      <Tabs defaultValue="general">
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="general">Général</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        {/* General */}
        <TabsContent value="general" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                Informations générales
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Nom complet *</Label>
                  <Input className="mt-1.5" value={settings.name} onChange={e => setSettings(s => ({ ...s, name: e.target.value }))} />
                </div>
                <div>
                  <Label>Acronyme</Label>
                  <Input className="mt-1.5" value={settings.acronym} onChange={e => setSettings(s => ({ ...s, acronym: e.target.value }))} placeholder="ex: UNB, LCS" />
                </div>
                <div>
                  <Label>Pays</Label>
                  <Select value={settings.country} onValueChange={v => setSettings(s => ({ ...s, country: v }))}>
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="BJ">Bénin</SelectItem>
                      <SelectItem value="CI">Côte d'Ivoire</SelectItem>
                      <SelectItem value="SN">Sénégal</SelectItem>
                      <SelectItem value="TG">Togo</SelectItem>
                      <SelectItem value="CM">Cameroun</SelectItem>
                      <SelectItem value="ML">Mali</SelectItem>
                      <SelectItem value="BF">Burkina Faso</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Ville</Label>
                  <Input className="mt-1.5" value={settings.city} onChange={e => setSettings(s => ({ ...s, city: e.target.value }))} />
                </div>
                <div>
                  <Label>Site web</Label>
                  <Input className="mt-1.5" value={settings.website} onChange={e => setSettings(s => ({ ...s, website: e.target.value }))} placeholder="https://" />
                </div>
                <div>
                  <Label>Fuseau horaire</Label>
                  <Select value={settings.timezone} onValueChange={v => setSettings(s => ({ ...s, timezone: v }))}>
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Africa/Porto-Novo">Africa/Porto-Novo (UTC+1)</SelectItem>
                      <SelectItem value="Africa/Abidjan">Africa/Abidjan (UTC+0)</SelectItem>
                      <SelectItem value="Africa/Dakar">Africa/Dakar (UTC+0)</SelectItem>
                      <SelectItem value="Africa/Douala">Africa/Douala (UTC+1)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Contacts officiels
              </CardTitle>
              <CardDescription>Ces informations apparaissent sur les documents générés</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Email de contact</Label>
                  <Input className="mt-1.5" type="email" value={settings.contact_email} onChange={e => setSettings(s => ({ ...s, contact_email: e.target.value }))} />
                </div>
                <div>
                  <Label>Téléphone</Label>
                  <Input className="mt-1.5" value={settings.contact_phone} onChange={e => setSettings(s => ({ ...s, contact_phone: e.target.value }))} />
                </div>
              </div>

              <div>
                <Label>Langue de l'interface</Label>
                <Select value={settings.language} onValueChange={v => setSettings(s => ({ ...s, language: v }))}>
                  <SelectTrigger className="mt-1.5 w-48"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Branding */}
        <TabsContent value="branding" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Palette className="h-4 w-4" />
                Identité visuelle
              </CardTitle>
              <CardDescription>Personnalisez l'apparence de l'espace étudiant</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Logo */}
              <div>
                <Label>Logo de l'université</Label>
                <div className="mt-2 flex items-center gap-4">
                  <div className="h-16 w-16 rounded-xl bg-muted flex items-center justify-center border-2 border-dashed border-border">
                    <Building2 className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4" />
                      Changer le logo
                    </Button>
                    <p className="text-xs text-muted-foreground mt-1">PNG fond transparent · 200×200px min · Max 2Mo</p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Color */}
              <div>
                <Label>Couleur principale</Label>
                <div className="mt-2 flex items-center gap-3">
                  <input
                    type="color"
                    value={settings.primary_color}
                    onChange={e => setSettings(s => ({ ...s, primary_color: e.target.value }))}
                    className="h-10 w-16 rounded-lg border border-border cursor-pointer p-1 bg-background"
                  />
                  <Input
                    className="w-32 font-mono text-sm"
                    value={settings.primary_color}
                    onChange={e => setSettings(s => ({ ...s, primary_color: e.target.value }))}
                  />
                  <div className="h-10 w-32 rounded-lg flex items-center justify-center text-white text-sm font-medium" style={{ background: settings.primary_color }}>
                    Aperçu
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-1.5">Utilisée pour les boutons et accents de l'espace étudiant</p>
              </div>

              <Separator />

              {/* Preview */}
              <div>
                <Label className="mb-2 block">Aperçu de l'espace étudiant</Label>
                <div className="rounded-xl border border-border overflow-hidden">
                  <div className="h-10 flex items-center px-4 gap-3" style={{ background: settings.primary_color }}>
                    <div className="h-5 w-5 rounded bg-white/20" />
                    <span className="text-white text-sm font-medium">{settings.acronym} — Espace Étudiant</span>
                  </div>
                  <div className="p-4 bg-muted/30">
                    <div className="h-4 bg-muted rounded w-32 mb-2" />
                    <div className="h-8 rounded-lg flex items-center px-3 text-white text-xs font-medium w-32" style={{ background: settings.primary_color }}>
                      Consulter mes notes
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Documents */}
        <TabsContent value="documents" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">En-tête des documents officiels</CardTitle>
              <CardDescription>Texte affiché en haut de chaque PV et relevé de notes généré</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>En-tête du PV de délibération</Label>
                <Textarea
                  className="mt-1.5 font-mono text-xs min-h-[120px]"
                  value={settings.pv_header}
                  onChange={e => setSettings(s => ({ ...s, pv_header: e.target.value }))}
                />
                <p className="text-xs text-muted-foreground mt-1">Chaque ligne = une ligne sur le document</p>
              </div>

              <div className="p-4 rounded-xl bg-muted/30 border border-border">
                <p className="text-xs font-medium text-muted-foreground mb-2">Aperçu de l'en-tête :</p>
                <div className="text-center space-y-0.5">
                  {settings.pv_header.split("\n").map((line, i) => (
                    <p key={i} className="text-xs font-medium">{line}</p>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications settings */}
        <TabsContent value="notifications" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Canaux de notification</CardTitle>
              <CardDescription>Configurez les canaux disponibles pour votre université</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { key: "notif_email", label: "Notifications email", desc: "Envoi automatique lors de la publication d'un PV", icon: Mail },
                { key: "notif_sms", label: "Notifications SMS", desc: "Via Africa's Talking — facturation à l'usage", icon: Phone },
                { key: "public_portal", label: "Portail public", desc: "Permettre les liens de consultation publique sans login", icon: Globe },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between p-4 rounded-xl border border-border">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center">
                      <item.icon className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                  <Switch
                    checked={settings[item.key as keyof typeof settings] as boolean}
                    onCheckedChange={v => setSettings(s => ({ ...s, [item.key]: v }))}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
