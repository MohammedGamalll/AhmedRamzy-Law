type SiteConfig = {
  name: string;
  shortName: string;
  description: string;
  url: string;
  logo: string;
  logoOnDark: string;
  emblem: string;
  ogImage: string;
  tagline: string;
  footerDescription: string;
  chairman: {
    name: string;
    title: string;
    image: string;
  };
  contact: {
    phoneDisplay: string;
    phoneTel: string;
    whatsapp: string;
    address: string;
  };
  social: { label: string; href: string }[];
  messages: {
    general: string;
    request: string;
  };
};

export const site: SiteConfig = {
  name: "مكتب اللواء أحمد رمزي للمحاماة والاستشارات القانونية",
  shortName: "مكتب اللواء أحمد رمزي",
  description:
    "مكتب اللواء أحمد رمزي للمحاماة والاستشارات القانونية، يقدم خدمات قانونية متكاملة للأفراد والشركات، وحلولًا قانونية تراعي احتياجات العملاء وتحمي حقوقهم ومصالحهم.",
  url: "",
  logo: "/images/branding/logo.png",
  logoOnDark: "/images/branding/logo-on-dark.png",
  emblem: "/images/branding/emblem.png",
  ogImage: "/images/branding/og.jpg",
  tagline: "للمحاماة والاستشارات القانونية",
  footerDescription: "حلول قانونية متكاملة لحماية حقوق عملائنا وصون مصالحهم بكل مهنية وسرية.",
  chairman: {
    name: "اللواء أحمد رمزي",
    title: "رئيس مجلس الإدارة",
    image: "/images/chairman/ahmed-ramzy.png",
  },
  contact: {
    phoneDisplay: "01108110390",
    phoneTel: "+201108110390",
    whatsapp: "201108110390",
    address: "1 شارع مصطفى النحاس، تقاطع شارع عباس العقاد، مدينة نصر",
  },
  social: [],
  messages: {
    general:
      "السلام عليكم، أرغب في الاستفسار عن الخدمات القانونية المقدمة من مكتب اللواء أحمد رمزي للمحاماة والاستشارات القانونية.",
    request:
      "السلام عليكم، أود تقديم طلب خدمة قانونية لدى مكتب اللواء أحمد رمزي للمحاماة والاستشارات القانونية، وأرغب في معرفة الخطوات المناسبة.",
  },
};

export function phoneHref() {
  return `tel:${site.contact.phoneTel}`;
}

export function mapHref() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.address)}`;
}

export function serviceRequestMessage(serviceName: string) {
  return `السلام عليكم، أود تقديم طلب بخصوص خدمة ${serviceName} لدى مكتب اللواء أحمد رمزي للمحاماة والاستشارات القانونية، وأرغب في معرفة المزيد من التفاصيل.`;
}
