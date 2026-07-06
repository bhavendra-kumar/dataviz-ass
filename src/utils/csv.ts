import type { DataRecord } from "@/types/dashboard";

/**
 * Convert an array of DataRecord objects to a CSV string.
 */
export function recordsToCsv(records: DataRecord[]): string {
  if (!records.length) return "";

  const columns: (keyof DataRecord)[] = [
    "title",
    "country",
    "region",
    "sector",
    "topic",
    "intensity",
    "likelihood",
    "relevance",
    "source",
    "pestle",
    "insight",
    "end_year",
    "start_year",
  ];

  const escape = (val: string | number | undefined | null): string => {
    if (val === undefined || val === null) return "";
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const header = columns.join(",");
  const rows = records.map((r) =>
    columns.map((col) => escape(r[col] as string | number | undefined)).join(",")
  );

  return [header, ...rows].join("\n");
}

/**
 * Trigger a CSV download in the browser.
 */
export function downloadCsv(csv: string, filename = "dashboard-export.csv"): void {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
