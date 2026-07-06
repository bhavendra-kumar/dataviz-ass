"use client";
import { Download } from "lucide-react";
import { useState } from "react";
import { recordsToCsv, downloadCsv } from "@/utils/csv";
import type { DataRecord } from "@/types/dashboard";

interface ExportButtonProps {
  records: DataRecord[];
}

export function ExportButton({ records }: ExportButtonProps) {
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      const csv = recordsToCsv(records);
      downloadCsv(csv, `dashboard-${new Date().toISOString().slice(0, 10)}.csv`);
    } finally {
      setTimeout(() => setExporting(false), 800);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={exporting || !records.length}
      className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs font-medium text-foreground hover:bg-muted hover:border-violet-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      aria-label="Export table to CSV"
    >
      <Download className="h-3.5 w-3.5" />
      {exporting ? "Exporting…" : "Export CSV"}
    </button>
  );
}
