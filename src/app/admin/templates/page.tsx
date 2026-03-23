"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label, Switch, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Tabs, TabsList, TabsTrigger, TabsContent, Separator } from "@/components/ui/index";
import { FileType, Eye, Save, RefreshCcw, Upload, Type, AlignLeft, AlignCenter } from "lucide-react";
import { toast } from "sonner";

export default function TemplatesPage() {
  const [pvConfig, setPvConfig] = useState({
    show_logo: true, show_stamp: false, show_cc: true, show_ds: true,
    show_rang: false, show_mention: false, orientation: "landscape",
    font_size: "small", header_title: "PROCÈS-VERBAL DE DÉLIBÉRATION",
    header_subtitle: "SESSION NORMALE — SEMESTRE 1",
    footer_text: "Document officiel de l'établissement",
  });

  const [releveConfig, setReleveConfig] = useState({
    show_logo: true, show_qr: true, show_mention: true, show_rang: false,
    official_stamp: "Le Directeur des Études",
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Templates de documents" description="Personnalisez l'apparence de vos PV et relevés de notes">
        <Button variant="outline" size="sm" onClick={() => toast.info("Prévisualisation...")}>
          <Eye className="h-4 w-4" />
          Prévisualiser
        </Button>
        <Button size="sm" onClick={() => toast.success("Configuration sauvegardée")}>
          <Save className="h-4 w-4" />
          Sauvegarder
        </Button>
      </PageHeader>

      <Tabs defaultValue="pv">
        <TabsList>
          <TabsTrigger value="pv">PV de délibération</TabsTrigger>
          <TabsTrigger value="releve">Relevé de notes</TabsTrigger>
        </TabsList>

        <TabsContent value="pv">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
            <div className="space-y-4">
              <Card>
                <CardHeader><CardTitle>En-tête du document</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Titre principal</Label>
                    <Input className="mt-1" value={pvConfig.header_title} onChange={e => setPvConfig(c => ({ ...c, header_title: e.target.value }))} />
                  </div>
                  <div>
                    <Label>Sous-titre</Label>
                    <Input className="mt-1" value={pvConfig.header_subtitle} onChange={e => setPvConfig(c => ({ ...c, header_subtitle: e.target.value }))} />
                  </div>
                  <div>
                    <Label>Texte de pied de page</Label>
                    <Input className="mt-1" value={pvConfig.footer_text} onChange={e => setPvConfig(c => ({ ...c, footer_text: e.target.value }))} />
                  </div>

                  {[
                    { key: "show_logo", label: "Afficher le logo", desc: "Logo de l'université en en-tête" },
                    { key: "show_stamp", label: "Cachet officiel", desc: "Emplacement pour tampon au bas du PV" },
                  ].map(item => (
                    <div key={item.key} className="flex items-center justify-between p-3 rounded-lg border border-border">
                      <div>
                        <p className="text-sm font-medium">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      <Switch checked={pvConfig[item.key as keyof typeof pvConfig] as boolean} onCheckedChange={v => setPvConfig(c => ({ ...c, [item.key]: v }))} />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Colonnes du tableau</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { key: "show_cc", label: "Colonne CC", desc: "Note de contrôle continu" },
                    { key: "show_ds", label: "Colonne DS", desc: "Note de devoir surveillé" },
                    { key: "show_rang", label: "Rang", desc: "Rang de l'étudiant dans la promotion" },
                    { key: "show_mention", label: "Mention", desc: "Mention obtenue (AB, B, TB)" },
                  ].map(item => (
                    <div key={item.key} className="flex items-center justify-between py-2">
                      <div>
                        <p className="text-sm font-medium">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      <Switch checked={pvConfig[item.key as keyof typeof pvConfig] as boolean} onCheckedChange={v => setPvConfig(c => ({ ...c, [item.key]: v }))} />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Mise en page</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Orientation</Label>
                    <Select value={pvConfig.orientation} onValueChange={v => setPvConfig(c => ({ ...c, orientation: v }))}>
                      <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="landscape">Paysage (recommandé)</SelectItem>
                        <SelectItem value="portrait">Portrait</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Taille de police</Label>
                    <Select value={pvConfig.font_size} onValueChange={v => setPvConfig(c => ({ ...c, font_size: v }))}>
                      <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="xsmall">Très petite (8pt)</SelectItem>
                        <SelectItem value="small">Petite (9pt) — recommandée</SelectItem>
                        <SelectItem value="medium">Moyenne (10pt)</SelectItem>
                        <SelectItem value="large">Grande (11pt)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Preview panel */}
            <div>
              <Card className="sticky top-4">
                <CardHeader className="pb-3">
                  <CardTitle>Aperçu</CardTitle>
                  <CardDescription>Représentation simplifiée du document</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border border-border rounded-lg overflow-hidden bg-white dark:bg-zinc-900 shadow-sm">
                    <div className="p-3 border-b border-border bg-muted/20 text-center">
                      <p className="text-xs font-bold uppercase tracking-wider">{pvConfig.header_title}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{pvConfig.header_subtitle}</p>
                    </div>
                    <div className="p-2">
                      <div className="overflow-x-auto">
                        <table className="w-full text-[8px] border-collapse">
                          <thead>
                            <tr className="bg-primary/10">
                              <th className="border border-border/50 px-1 py-0.5">N°</th>
                              <th className="border border-border/50 px-1 py-0.5">Matricule</th>
                              <th className="border border-border/50 px-1 py-0.5">Nom</th>
                              {pvConfig.show_cc && <th className="border border-border/50 px-1 py-0.5">CC</th>}
                              {pvConfig.show_ds && <th className="border border-border/50 px-1 py-0.5">DS</th>}
                              <th className="border border-border/50 px-1 py-0.5">Moy</th>
                              {pvConfig.show_mention && <th className="border border-border/50 px-1 py-0.5">Mention</th>}
                              <th className="border border-border/50 px-1 py-0.5">Statut</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[1, 2, 3].map(n => (
                              <tr key={n} className={n % 2 === 0 ? "bg-muted/20" : ""}>
                                <td className="border border-border/50 px-1 py-0.5 text-center">{n}</td>
                                <td className="border border-border/50 px-1 py-0.5">23INF00{n}</td>
                                <td className="border border-border/50 px-1 py-0.5">NOM {n}</td>
                                {pvConfig.show_cc && <td className="border border-border/50 px-1 py-0.5 text-center">12</td>}
                                {pvConfig.show_ds && <td className="border border-border/50 px-1 py-0.5 text-center">13</td>}
                                <td className="border border-border/50 px-1 py-0.5 text-center font-semibold">12.5</td>
                                {pvConfig.show_mention && <td className="border border-border/50 px-1 py-0.5 text-center">AB</td>}
                                <td className="border border-border/50 px-1 py-0.5 text-center text-success text-[7px]">Admis</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="p-2 border-t border-border bg-muted/20 text-center">
                      <p className="text-[8px] text-muted-foreground">{pvConfig.footer_text}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-3" onClick={() => toast.info("Prévisualisation PDF...")}>
                    <Eye className="h-4 w-4" />
                    Ouvrir l'aperçu PDF complet
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="releve">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
            <Card>
              <CardHeader><CardTitle>Relevé de notes individuel</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {[
                  { key: "show_logo", label: "Logo université", desc: "" },
                  { key: "show_qr", label: "QR code d'authenticité", desc: "Recommandé — permet la vérification" },
                  { key: "show_mention", label: "Mention", desc: "" },
                  { key: "show_rang", label: "Rang dans la promotion", desc: "" },
                ].map(item => (
                  <div key={item.key} className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <div>
                      <p className="text-sm font-medium">{item.label}</p>
                      {item.desc && <p className="text-xs text-muted-foreground">{item.desc}</p>}
                    </div>
                    <Switch checked={releveConfig[item.key as keyof typeof releveConfig] as boolean} onCheckedChange={v => setReleveConfig(c => ({ ...c, [item.key]: v }))} />
                  </div>
                ))}
                <div>
                  <Label>Mention de signature officielle</Label>
                  <Input className="mt-1" value={releveConfig.official_stamp} onChange={e => setReleveConfig(c => ({ ...c, official_stamp: e.target.value }))} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
