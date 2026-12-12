export const SPECIES_OPTIONS = ["Kedi", "Köpek", "Kuş", "Diğer"];

export const RECORD_TYPES = [
  "Aşı Takibi",
  "Veteriner Muayenesi",
  "Kilo & Bakım",
  "İlaç / Parazit",
];

export const INITIAL_RECORDS = [
  {
    id: 1,
    petName: "Pamuk",
    species: "Kedi",
    recordType: "Aşı Takibi",
    date: "2026-12-18",
    weight: "4.2",
    status: "Planlandı",
    notes: "Yıllık karma aşı tekrarı yapılacak.",
  },
  {
    id: 2,
    petName: "Poyraz",
    species: "Köpek",
    recordType: "Veteriner Muayenesi",
    date: "2026-12-10",
    weight: "14.5",
    status: "Tamamlandı",
    notes: "Genel kontrol ve diş bakımı sorunsuz geçti.",
  },
  {
    id: 3,
    petName: "Limon",
    species: "Kuş",
    recordType: "Kilo & Bakım",
    date: "2026-12-22",
    weight: "0.09",
    status: "Planlandı",
    notes: "Gaga ve tırnak bakımı kontrolü.",
  },
];