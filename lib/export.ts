/**
 * CSV Export Utilities
 *
 * Provides functions for exporting data to CSV format.
 */

export interface CSVExportOptions {
  filename?: string;
  headers?: readonly string[] | string[];
}

/**
 * Converts an array of objects to CSV string format
 */
export function objectsToCSV<T extends Record<string, any>>(
  data: T[],
  options?: CSVExportOptions
): string {
  if (!data || data.length === 0) {
    return "";
  }

  const headers = options?.headers || Object.keys(data[0]);
  const csvRows: string[] = [];

  // Add header row
  csvRows.push(headers.map(escapeCSVField).join(","));

  // Add data rows
  for (const row of data) {
    const values = headers.map((header) => {
      const value = row[header];
      return escapeCSVField(formatCSVValue(value));
    });
    csvRows.push(values.join(","));
  }

  return csvRows.join("\n");
}

/**
 * Escapes a CSV field value by wrapping in quotes if needed
 */
function escapeCSVField(value: string): string {
  if (value === null || value === undefined) {
    return "";
  }

  const strValue = String(value);

  // If value contains comma, quote, or newline, wrap in quotes and escape quotes
  if (strValue.includes(",") || strValue.includes('"') || strValue.includes("\n")) {
    return `"${strValue.replace(/"/g, '""')}"`;
  }

  return strValue;
}

/**
 * Formats a value for CSV export
 */
function formatCSVValue(value: any): string {
  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value);
}

/**
 * Triggers a browser download of CSV data
 * (Client-side only - use with NextResponse in server components)
 */
export function downloadCSV(csvContent: string, filename: string): void {
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename.endsWith(".csv") ? filename : `${filename}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Creates a NextResponse with CSV attachment headers
 */
export function csvResponse(csvContent: string, filename: string): Response {
  return new Response(csvContent, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-cache",
    },
  });
}

/**
 * Generates a timestamp for use in filenames
 */
export function getExportTimestamp(): string {
  const now = new Date();
  return now.toISOString().replace(/[:.]/g, "-").split("T")[0];
}

/**
 * Common export configurations
 */
export const EXPORT_CONFIGS = {
  users: {
    filename: "users-export",
    headers: ["id", "email", "name", "role", "avatarUrl", "bio", "createdAt", "updatedAt"],
  },
  purchases: {
    filename: "purchases-export",
    headers: ["id", "clerkId", "stripeCustomerId", "stripeSessionId", "stripePaymentIntentId", "amount", "currency", "status", "productName", "createdAt", "updatedAt"],
  },
} as const;
