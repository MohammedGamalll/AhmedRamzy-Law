import type { ProcessStep } from "@/types";

export const workProcess: ProcessStep[] = [
  {
    id: "request",
    number: "01",
    title: "إرسال طلب الخدمة",
    description: "إرسال الطلب مع توضيح طبيعته والمعلومات الأولية.",
    icon: "send",
  },
  {
    id: "review",
    number: "02",
    title: "مراجعة البيانات والمستندات",
    description: "مراجعة البيانات والمستندات المتاحة ودراسة تفاصيل الطلب.",
    icon: "files",
  },
  {
    id: "contact",
    number: "03",
    title: "التواصل مع العميل",
    description: "مناقشة التفاصيل وتوضيح الخطوات المتوقعة.",
    icon: "messages",
  },
  {
    id: "path",
    number: "04",
    title: "تحديد الإجراءات المناسبة",
    description: "تحديد المسار المناسب وفق طبيعة الطلب.",
    icon: "route",
  },
  {
    id: "follow",
    number: "05",
    title: "متابعة الطلب وإطلاع العميل",
    description: "متابعة الإجراءات وإطلاع العميل على المستجدات.",
    icon: "clipboard",
  },
];
