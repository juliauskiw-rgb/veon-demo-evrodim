// All facts come from veon/client.json (company.contacts, socials, products_services, facts C-001…C-011).
// Disputed data (I-002, I-003: 36 months, 3–7 %, «до 5 %», 14/18 towns, years) is intentionally absent.
import type { ImageMetadata } from "astro";

import vh1 from "../assets/houses/vh49-1.jpg";
import vh2 from "../assets/houses/vh49-2.jpg";
import vh3 from "../assets/houses/vh49-3.jpg";
import z11 from "../assets/houses/zb61-1.jpg";
import z12 from "../assets/houses/zb61-2.jpg";
import z13 from "../assets/houses/zb61-3.jpg";
import z21 from "../assets/houses/zb62-1.jpg";
import z22 from "../assets/houses/zb62-2.jpg";
import z23 from "../assets/houses/zb62-3.jpg";
import z31 from "../assets/houses/zb63-1.jpg";
import z32 from "../assets/houses/zb63-2.jpg";
import z33 from "../assets/houses/zb63-3.jpg";
import z41 from "../assets/houses/zb64-1.jpg";
import z42 from "../assets/houses/zb64-2.jpg";
import z43 from "../assets/houses/zb64-3.jpg";
import pAmsterdam from "../assets/projects/amsterdam.jpg";
import pBarselona from "../assets/projects/barselona.jpg";
import pKembrydzh from "../assets/projects/kembrydzh.jpg";
import pMalaPraha from "../assets/projects/mala-praha.jpg";
import pMonako from "../assets/projects/monako.jpg";
import pPraha from "../assets/projects/praha.jpg";
import pVarshava from "../assets/projects/varshava.jpg";
import pZheneva from "../assets/projects/zheneva.jpg";

export const contacts = {
  phone: { href: "tel:+380972505050", display: "(097) 250-50-50" },
  viber: "viber://pa?chatURI=evrodim",
  telegram: "https://t.me/EvrodimBot",
  email: "info@evrodim.com",
  address: "с. Петропавлівська Борщагівка, вул. Соборна, 2В, БЦ «Golden River», офіс 1",
  route: "https://www.google.com/maps/search/?api=1&query=%D0%9F%D0%B5%D1%82%D1%80%D0%BE%D0%BF%D0%B0%D0%B2%D0%BB%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D0%B0%20%D0%91%D0%BE%D1%80%D1%89%D0%B0%D0%B3%D1%96%D0%B2%D0%BA%D0%B0%2C%20%D0%B2%D1%83%D0%BB.%20%D0%A1%D0%BE%D0%B1%D0%BE%D1%80%D0%BD%D0%B0%202%D0%92",
  hours: "Пн–пт, 9:00–17:00",
};

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/evrodim/" },
  { name: "Facebook", href: "https://www.facebook.com/evrodimcom" },
  { name: "YouTube", href: "https://www.youtube.com/@evrodimvideokiev" },
  { name: "TikTok", href: "https://www.tiktok.com/@evrodim" },
];

export interface Photo { src: ImageMetadata; alt: string; render?: boolean }
export interface House {
  id: string; code: string; name: string; town: "Зелений бульвар" | "Вишневий хуторок"; townKey: "zb" | "vh";
  area: number; plot: string; ready: boolean; status: string;
  price: number; priceUsd: number; photos: Photo[];
}

const uah = (n: number) => n.toLocaleString("uk-UA").replace(/ | /g, " ");
export const fmt = uah;

export const houses: House[] = [
  {
    id: "vh-49", code: "ВХ-49", name: "Амстердам", town: "Вишневий хуторок", townKey: "vh",
    area: 100, plot: "6", ready: true, status: "Готовий", price: 5557500, priceUsd: 123500,
    photos: [
      { src: vh1, alt: "Будинок Амстердам, ділянка ВХ-49, Вишневий хуторок", render: true },
      { src: vh2, alt: "Будинок Амстердам, фасад з входом", render: true },
      { src: vh3, alt: "Будинок Амстердам, тераса", render: true },
    ],
  },
  {
    id: "zb6-1", code: "ЗБ6-1", name: "Котедж 90", town: "Зелений бульвар", townKey: "zb",
    area: 90, plot: "6,11", ready: true, status: "Готовий", price: 6750000, priceUsd: 150000,
    photos: [
      { src: z11, alt: "Котедж 90, ділянка ЗБ6-1, Зелений бульвар, вигляд з вулиці" },
      { src: z12, alt: "Котедж 90, ділянка ЗБ6-1, двір" },
      { src: z13, alt: "Котедж 90, ділянка ЗБ6-1, тераса" },
    ],
  },
  {
    id: "zb6-2", code: "ЗБ6-2", name: "Котедж 116", town: "Зелений бульвар", townKey: "zb",
    area: 116, plot: "6,24", ready: true, status: "Готовий", price: 7695000, priceUsd: 171000,
    photos: [
      { src: z23, alt: "Котедж 116, ділянка ЗБ6-2, Зелений бульвар, фасад" },
      { src: z21, alt: "Котедж 116, ділянка ЗБ6-2, вигляд з вулиці" },
      { src: z22, alt: "Котедж 116, ділянка ЗБ6-2, паркан і вхід" },
    ],
  },
  {
    id: "zb6-3", code: "ЗБ6-3", name: "Котедж 120", town: "Зелений бульвар", townKey: "zb",
    area: 120, plot: "6,33", ready: true, status: "Готовий", price: 7479000, priceUsd: 166200,
    photos: [
      { src: z32, alt: "Котедж 120, ділянка ЗБ6-3, Зелений бульвар, фасад" },
      { src: z31, alt: "Котедж 120, ділянка ЗБ6-3, вигляд з вулиці" },
      { src: z33, alt: "Котедж 120, ділянка ЗБ6-3, навіс для авто" },
    ],
  },
  {
    id: "zb6-4", code: "ЗБ6-4", name: "Котедж 160", town: "Зелений бульвар", townKey: "zb",
    area: 160, plot: "6,33", ready: false, status: "Здача: 4 квартал 2026", price: 8820000, priceUsd: 196000,
    photos: [
      { src: z43, alt: "Котедж 160, ділянка ЗБ6-4, Зелений бульвар", render: true },
      { src: z41, alt: "Котедж 160, ділянка ЗБ6-4, будівництво" },
      { src: z42, alt: "Котедж 160, ділянка ЗБ6-4, стіни з газоблоку" },
    ],
  },
];

export const towns = [
  { km: 4, name: "Європа", village: "с. Білогородка", fact: "Камерне містечко на 54 будинки. Розпродано.", sold: true },
  { km: 5, name: "Зелений бульвар", village: "с. Білогородка", fact: "Збудовано понад 200 будинків.", ready: 4, filter: "zb" },
  { km: 6, name: "Вишневий хуторок", village: "с. Петропавлівське", fact: "Будується 7 черга.", ready: 1, filter: "vh" },
  { km: 12, name: "Нова Олександрівка", village: "с. Безуглівка", fact: "Третя черга містечка." },
  { km: 36, name: "Лісове озеро", village: "с. Лишня", fact: "Ліс і озеро поруч." },
] as const;

export interface Project { key: string; name: string; area: number; img: ImageMetadata }
export const projects: { one: Project[]; two: Project[] } = {
  one: [
    { key: "mala-praha", name: "Мала Прага", area: 68, img: pMalaPraha },
    { key: "praha", name: "Прага", area: 78, img: pPraha },
    { key: "zheneva", name: "Женева", area: 106, img: pZheneva },
  ],
  two: [
    { key: "amsterdam", name: "Амстердам", area: 100, img: pAmsterdam },
    { key: "kembrydzh", name: "Кембридж", area: 103, img: pKembrydzh },
    { key: "varshava", name: "Варшава", area: 122, img: pVarshava },
    { key: "barselona", name: "Барселона", area: 140, img: pBarselona },
    { key: "monako", name: "Монако", area: 236, img: pMonako },
  ],
};

export const NOTE = "Розділ у розробці";
