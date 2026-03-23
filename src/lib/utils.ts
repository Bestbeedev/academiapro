import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    ...options,
  }).format(typeof date === "string" ? new Date(date) : date);
}

export function formatDateTime(date: string | Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(typeof date === "string" ? new Date(date) : date);
}

export function formatNumber(n: number) {
  return new Intl.NumberFormat("fr-FR").format(n);
}

export function formatCurrency(amount: number, currency = "EUR") {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatGrade(grade: number | null | undefined): string {
  if (grade === null || grade === undefined) return "—";
  return grade.toFixed(2);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function generateAccessCode(length = 8): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + "...";
}

export function getStatusBadgeClass(status: string): string {
  switch (status) {
    case "admis":
      return "badge-admis";
    case "ajourné":
    case "ajourne":
      return "badge-ajourné";
    case "absent":
      return "badge-absent";
    case "dispensé":
    case "dispense":
      return "badge-dispensé";
    default:
      return "badge-dispensé";
  }
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    admis: "Admis",
    ajourné: "Ajourné",
    ajourne: "Ajourné",
    absent: "Absent",
    dispensé: "Dispensé",
    dispense: "Dispensé",
  };
  return labels[status] ?? status;
}

export function isFailed(grade: number | null | undefined, threshold = 10): boolean {
  if (grade === null || grade === undefined) return false;
  return grade < threshold;
}

export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function bytesToSize(bytes: number): string {
  const sizes = ["o", "Ko", "Mo", "Go"];
  if (bytes === 0) return "0 o";
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
}
