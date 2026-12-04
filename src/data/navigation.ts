import { team } from "@/data/team";
import type { NavItem } from "@/types";

const navigationItems: NavItem[] = [
  { id: "hero", label: "الرئيسية" },
  { id: "about", label: "عن المكتب" },
  { id: "team", label: "الهيكل التنفيذي" },
  { id: "services", label: "الخدمات القانونية" },
  { id: "why", label: "لماذا نحن", footerLabel: "لماذا تختارنا" },
  { id: "process", label: "آلية العمل" },
  { id: "contact", label: "تواصل معنا" },
];

export const navigation = navigationItems.filter((item) => item.id !== "team" || team.length > 0);

export const headerNavigation = navigation.filter((item) => item.id !== "process");
