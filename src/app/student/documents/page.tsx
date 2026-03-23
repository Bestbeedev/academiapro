"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, QrCode, Shield, ExternalLink } from "lucide-react";
import { formatDate, formatDateTime } from "@/lib/utils";
import { toast } from "sonner";

const DOCUMENTS = [
  { id: "d1", type: "releve_notes", session: "Session Normale S1 2023-24", filiere: "SIL1", generated_at: "2024-01-15T11:00:00Z", qr_token: "abc123", download_count: 3 },
  { id: "d2", type: "pv_deliberation", session: "Session Normale S1 2023-24", filiere: "SIL1", generated_at: "2024-01-15T10:30:00Z", qr_token: "def456", download_count: 1 },
  { id: "d3", type: "releve_notes", session: "Rattrapage S2 2022-23", filiere: "SIL1", generated_at: "2023-07-20T09:00:00Z", qr_token: "ghi789", download_count: 5 },
];

const TYPE_LABELS = {
  releve_notes: "Relevé de notes",
  pv_deliberation: "PV de délibération",
};

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-display font-bold">Mes documents</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Téléchargez vos relevés de notes et PV officiels</p>
      </div>

      {/* Info */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-3">
        <Shield className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
        <div className="text-sm">
          <p className="font-medium text-primary mb-1">Documents authentifiés par QR code</p>
          <p className="text-xs text-muted-foreground">
            Chaque document contient un QR code unique qui permet de vérifier son authenticité. Scannez le QR code ou visitez la page de vérification pour confirmer la validité du document.
          </p>
        </div>
      </div>

      {/* Documents list */}
      <div className="space-y-3">
        {DOCUMENTS.map(doc => (
          <Card key={doc.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className={`h-11 w-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  doc.type === "releve_notes" ? "bg-primary/10" : "bg-muted"
                }`}>
                  <FileText className={`h-5 w-5 ${doc.type === "releve_notes" ? "text-primary" : "text-muted-foreground"}`} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-medium text-sm">{TYPE_LABELS[doc.type as keyof typeof TYPE_LABELS]}</p>
                    <Badge variant="outline" className="text-[10px]">{doc.filiere}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{doc.session}</p>
                  <div className="flex items-center gap-3 mt-1 text-[10px] text-muted-foreground">
                    <span>Généré le {formatDateTime(doc.generated_at)}</span>
                    <span>{doc.download_count} téléchargement(s)</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    title="Vérifier l'authenticité"
                    onClick={() => window.open(`/verify/${doc.qr_token}`, "_blank")}
                  >
                    <QrCode className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast.success("Téléchargement du PDF...")}
                  >
                    <Download className="h-4 w-4" />
                    Télécharger
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {DOCUMENTS.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          <FileText className="h-10 w-10 mx-auto mb-3 opacity-30" />
          <p className="font-medium">Aucun document disponible</p>
          <p className="text-sm mt-1">Vos relevés apparaîtront ici après la publication des résultats.</p>
        </div>
      )}
    </div>
  );
}
