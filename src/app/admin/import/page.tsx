"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  Progress, Tabs, TabsList, TabsTrigger, TabsContent,
  Label,
} from "@/components/ui/index";
import {
  Upload, FileSpreadsheet, CheckCircle2, XCircle, AlertTriangle,
  ArrowRight, RefreshCcw, Download, Info, ChevronRight,
} from "lucide-react";
import { cn, formatGrade } from "@/lib/utils";
import { toast } from "sonner";

type ImportStep = "upload" | "mapping" | "preview" | "importing" | "done";

interface ParsedRow {
  row: number;
  matricule: string;
  code_matiere: string;
  cc: string;
  ds: string;
  moy: string;
  statut: string;
  valid: boolean;
  errors: string[];
}

const SESSIONS = [
  { id: "s1", label: "Session Normale S1 2023-24 — SIL1" },
  { id: "s2", label: "Session Normale S1 2023-24 — GB1" },
  { id: "s3", label: "Rattrapage S1 2023-24 — SIL1" },
];

// Mock parsed data simulating a CSV parse
const MOCK_PARSED: ParsedRow[] = [
  { row: 2, matricule: "23INF001", code_matiere: "MAT101", cc: "13", ds: "11", moy: "12.00", statut: "admis", valid: true, errors: [] },
  { row: 3, matricule: "23INF002", code_matiere: "MAT101", cc: "16", ds: "15", moy: "15.50", statut: "admis", valid: true, errors: [] },
  { row: 4, matricule: "23INF003", code_matiere: "MAT101", cc: "5", ds: "4", moy: "4.50", statut: "ajourné", valid: true, errors: [] },
  { row: 5, matricule: "23INF999", code_matiere: "MAT101", cc: "10", ds: "9", moy: "9.50", statut: "admis", valid: false, errors: ["Matricule inconnu dans le système"] },
  { row: 6, matricule: "23INF004", code_matiere: "MAT999", cc: "11", ds: "10", moy: "10.50", statut: "admis", valid: false, errors: ["Code matière MAT999 non configuré"] },
  { row: 7, matricule: "23INF001", code_matiere: "ALG101", cc: "15", ds: "14", moy: "14.50", statut: "admis", valid: true, errors: [] },
  { row: 8, matricule: "23INF002", code_matiere: "ALG101", cc: "14", ds: "16", moy: "15.00", statut: "admis", valid: true, errors: [] },
];

const CSV_COLUMNS = ["matricule", "code_matiere", "cc", "ds", "moy", "statut"];
const FILE_COLUMNS = ["Matricule_Etudiant", "Code_UE", "Note_CC", "Note_DS", "Moyenne", "Decision"];

export default function ImportPage() {
  const [step, setStep] = useState<ImportStep>("upload");
  const [session, setSession] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [mapping, setMapping] = useState<Record<string, string>>({
    matricule: "Matricule_Etudiant",
    code_matiere: "Code_UE",
    cc: "Note_CC",
    ds: "Note_DS",
    moy: "Moyenne",
    statut: "Decision",
  });
  const [importProgress, setImportProgress] = useState(0);
  const [filterValid, setFilterValid] = useState<"all" | "valid" | "error">("all");

  const validRows = MOCK_PARSED.filter(r => r.valid);
  const errorRows = MOCK_PARSED.filter(r => !r.valid);
  const displayRows = filterValid === "all" ? MOCK_PARSED : filterValid === "valid" ? validRows : errorRows;

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) {
      setFile(accepted[0]);
      toast.success(`Fichier "${accepted[0].name}" chargé`);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/csv": [".csv"],
      "application/vnd.ms-excel": [".xls"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
    },
    maxFiles: 1,
  });

  const handleValidateMapping = () => {
    setStep("preview");
  };

  const handleImport = async () => {
    setStep("importing");
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(r => setTimeout(r, 150));
      setImportProgress(i);
    }
    setStep("done");
    toast.success(`${validRows.length} résultats importés avec succès`);
  };

  const stepIndex = ["upload", "mapping", "preview", "importing", "done"].indexOf(step);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Import des résultats"
        description="Importez les résultats depuis un fichier CSV/Excel ou via l'API"
      >
        <Button variant="outline" size="sm" asChild>
          <a href="/admin/api-keys">Voir l'API</a>
        </Button>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4" />
          Télécharger le modèle CSV
        </Button>
      </PageHeader>

      {/* Stepper */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {["Choisir session", "Upload fichier", "Mapping colonnes", "Prévisualiser", "Importer"].map((label, i) => (
          <div key={label} className="flex items-center gap-2 flex-shrink-0">
            <div className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
              i <= stepIndex ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}>
              <span className={cn(
                "h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold",
                i <= stepIndex ? "bg-primary-foreground/20" : "bg-muted-foreground/20"
              )}>
                {i < stepIndex ? <CheckCircle2 className="h-3 w-3" /> : i + 1}
              </span>
              {label}
            </div>
            {i < 4 && <ChevronRight className="h-3 w-3 text-muted-foreground flex-shrink-0" />}
          </div>
        ))}
      </div>

      {/* Step 1 — Session + Upload */}
      {(step === "upload") && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">1. Choisir la session</CardTitle>
              <CardDescription>Les résultats seront associés à cette session</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Session d'examen *</Label>
                <Select value={session} onValueChange={setSession}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Sélectionner une session..." />
                  </SelectTrigger>
                  <SelectContent>
                    {SESSIONS.map(s => (
                      <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="p-3 rounded-lg bg-muted/50 space-y-1">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <Info className="h-3 w-3" />
                  Format CSV attendu
                </div>
                <code className="text-xs text-foreground block">
                  matricule, code_matiere, cc, ds, moy, statut
                </code>
                <p className="text-xs text-muted-foreground">
                  Les colonnes cc et ds sont optionnelles. statut : admis / ajourné / absent / dispensé
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">2. Charger le fichier</CardTitle>
              <CardDescription>CSV ou Excel — max 10 Mo</CardDescription>
            </CardHeader>
            <CardContent>
              <div
                {...getRootProps()}
                className={cn(
                  "border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200",
                  isDragActive
                    ? "border-primary bg-primary/5"
                    : file
                    ? "border-success bg-success/5"
                    : "border-border hover:border-primary/50 hover:bg-muted/30"
                )}
              >
                <input {...getInputProps()} />
                {file ? (
                  <div className="space-y-2">
                    <CheckCircle2 className="h-10 w-10 text-success mx-auto" />
                    <p className="font-medium text-sm">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} Ko — Cliquez pour changer</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <FileSpreadsheet className="h-10 w-10 text-muted-foreground mx-auto" />
                    <div>
                      <p className="font-medium text-sm">
                        {isDragActive ? "Déposez le fichier ici" : "Glissez-déposez votre fichier"}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">ou cliquez pour parcourir — CSV, XLS, XLSX</p>
                    </div>
                  </div>
                )}
              </div>

              <Button
                className="w-full mt-4"
                disabled={!file || !session}
                onClick={() => setStep("mapping")}
              >
                <ArrowRight className="h-4 w-4" />
                Continuer vers le mapping
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Step 2 — Column mapping */}
      {step === "mapping" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Associer les colonnes</CardTitle>
            <CardDescription>
              Associez les colonnes de votre fichier aux champs attendus par le système
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CSV_COLUMNS.map(col => (
                <div key={col} className="flex items-center gap-3">
                  <div className="w-32 flex-shrink-0">
                    <span className="text-sm font-medium font-mono bg-primary/10 text-primary px-2 py-1 rounded">
                      {col}
                    </span>
                    {["matricule", "moy", "statut"].includes(col) && (
                      <span className="text-destructive text-xs ml-1">*</span>
                    )}
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <Select
                    value={mapping[col]}
                    onValueChange={v => setMapping(m => ({ ...m, [col]: v }))}
                  >
                    <SelectTrigger className="flex-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="(ignorer)">(ignorer)</SelectItem>
                      {FILE_COLUMNS.map(fc => (
                        <SelectItem key={fc} value={fc}>{fc}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>

            <div className="flex justify-between pt-2">
              <Button variant="outline" onClick={() => setStep("upload")}>Retour</Button>
              <Button onClick={handleValidateMapping}>
                <CheckCircle2 className="h-4 w-4" />
                Valider et prévisualiser
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3 — Preview */}
      {step === "preview" && (
        <div className="space-y-4">
          {/* Summary */}
          <div className="grid grid-cols-3 gap-3">
            <Card className="p-4 text-center">
              <p className="text-xs text-muted-foreground">Total lignes</p>
              <p className="text-2xl font-display font-bold">{MOCK_PARSED.length}</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-xs text-muted-foreground">Valides</p>
              <p className="text-2xl font-display font-bold text-success">{validRows.length}</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-xs text-muted-foreground">Erreurs</p>
              <p className="text-2xl font-display font-bold text-destructive">{errorRows.length}</p>
            </Card>
          </div>

          {errorRows.length > 0 && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-warning/10 border border-warning/20">
              <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-warning">
                  {errorRows.length} ligne{errorRows.length > 1 ? "s" : ""} avec des erreurs
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Seules les lignes valides ({validRows.length}) seront importées. Les erreurs seront ignorées.
                </p>
              </div>
            </div>
          )}

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Prévisualisation des données</CardTitle>
                <div className="flex gap-2">
                  {["all", "valid", "error"].map(f => (
                    <Button
                      key={f}
                      size="sm"
                      variant={filterValid === f ? "default" : "outline"}
                      onClick={() => setFilterValid(f as "all" | "valid" | "error")}
                      className="text-xs"
                    >
                      {f === "all" ? "Tous" : f === "valid" ? `Valides (${validRows.length})` : `Erreurs (${errorRows.length})`}
                    </Button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="px-3 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase">Ligne</th>
                      <th className="px-3 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase">Matricule</th>
                      <th className="px-3 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase">Matière</th>
                      <th className="px-3 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase">CC</th>
                      <th className="px-3 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase">DS</th>
                      <th className="px-3 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase">Moy</th>
                      <th className="px-3 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase">Statut</th>
                      <th className="px-3 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase">Validation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {displayRows.map(row => (
                      <tr key={row.row} className={cn("hover:bg-muted/20 transition-colors", !row.valid && "bg-destructive/5")}>
                        <td className="px-3 py-2 text-muted-foreground text-xs">{row.row}</td>
                        <td className="px-3 py-2 font-mono text-xs font-medium">{row.matricule}</td>
                        <td className="px-3 py-2 font-mono text-xs">{row.code_matiere}</td>
                        <td className="px-3 py-2 text-center text-xs">{row.cc || "—"}</td>
                        <td className="px-3 py-2 text-center text-xs">{row.ds || "—"}</td>
                        <td className="px-3 py-2 text-center text-xs font-semibold">{row.moy}</td>
                        <td className="px-3 py-2">
                          <Badge
                            variant={row.statut === "admis" ? "success" : row.statut === "ajourné" ? "destructive" : "muted"}
                            className="text-[10px]"
                          >
                            {row.statut}
                          </Badge>
                        </td>
                        <td className="px-3 py-2">
                          {row.valid ? (
                            <CheckCircle2 className="h-4 w-4 text-success" />
                          ) : (
                            <div className="flex items-center gap-1.5">
                              <XCircle className="h-4 w-4 text-destructive flex-shrink-0" />
                              <span className="text-xs text-destructive">{row.errors[0]}</span>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep("mapping")}>Retour</Button>
            <Button onClick={handleImport} disabled={validRows.length === 0}>
              <Upload className="h-4 w-4" />
              Importer {validRows.length} ligne{validRows.length > 1 ? "s" : ""} valide{validRows.length > 1 ? "s" : ""}
            </Button>
          </div>
        </div>
      )}

      {/* Step 4 — Importing progress */}
      {step === "importing" && (
        <Card className="max-w-md mx-auto">
          <CardContent className="pt-8 pb-8 text-center space-y-6">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <Upload className="h-8 w-8 text-primary animate-bounce" />
            </div>
            <div>
              <p className="font-display font-semibold text-lg">Import en cours...</p>
              <p className="text-sm text-muted-foreground mt-1">Veuillez ne pas fermer cette page</p>
            </div>
            <div className="space-y-2">
              <Progress value={importProgress} className="h-2" />
              <p className="text-xs text-muted-foreground">{importProgress}%</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 5 — Done */}
      {step === "done" && (
        <Card className="max-w-md mx-auto">
          <CardContent className="pt-8 pb-8 text-center space-y-6">
            <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-8 w-8 text-success" />
            </div>
            <div>
              <p className="font-display font-semibold text-lg">Import terminé !</p>
              <p className="text-sm text-muted-foreground mt-1">
                {validRows.length} résultats importés avec succès
                {errorRows.length > 0 && ` · ${errorRows.length} erreurs ignorées`}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <Button asChild>
                <a href="/admin/pv">Voir le PV de délibération</a>
              </Button>
              <Button variant="outline" onClick={() => { setStep("upload"); setFile(null); setSession(""); setImportProgress(0); }}>
                <RefreshCcw className="h-4 w-4" />
                Nouvel import
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
