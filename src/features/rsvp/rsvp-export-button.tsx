"use client";

import { Button } from "@/components/ui/button";
import type { RsvpResponse } from "@/types/database";

export function RsvpExportButton({ rows }: { rows: RsvpResponse[] }) {
  function exportCsv() {
    const header = ["guest_name", "status", "guest_count", "phone", "message", "created_at"];
    const lines = [
      header.join(","),
      ...rows.map((r) =>
        [
          csv(r.guest_name),
          csv(r.status),
          r.guest_count,
          csv(r.phone ?? ""),
          csv(r.message ?? ""),
          csv(r.created_at),
        ].join(","),
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aradhana-rsvps.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Button variant="outline" onClick={exportCsv} disabled={rows.length === 0}>
      Export CSV
    </Button>
  );
}

function csv(value: string) {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
