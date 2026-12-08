import { AppWindow, Gauge, KeyRound, Laptop, Mail, Printer, Wifi, type LucideIcon } from "lucide-react";
import type { Category } from "@/data/guides";

export const categoryIcon: Record<Category, LucideIcon> = {
  Network: Wifi,
  Printer: Printer,
  Account: KeyRound,
  Email: Mail,
  "Slow PC": Gauge,
  Hardware: Laptop,
  Software: AppWindow,
};
