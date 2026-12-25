export type CatalogPage = { number: number; title: string; image: string; thumbnail: string; width: number; height: number; sourceSpread: number; sourcePage: number | null };
export type CatalogBrand = { slug: string; name: string; pages: CatalogPage[] };

export const catalogBrands: CatalogBrand[] = [
  {
    "slug": "konica-minolta",
    "name": "Konica Minolta",
    "pages": [
      {
        "number": 1,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/konica-minolta-01.webp",
        "thumbnail": "/catalog/2026/konica-minolta-01-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 4,
        "sourcePage": 5
      },
      {
        "number": 2,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/konica-minolta-02.webp",
        "thumbnail": "/catalog/2026/konica-minolta-02-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 5,
        "sourcePage": 6
      },
      {
        "number": 3,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/konica-minolta-03.webp",
        "thumbnail": "/catalog/2026/konica-minolta-03-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 5,
        "sourcePage": 7
      },
      {
        "number": 4,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/konica-minolta-04.webp",
        "thumbnail": "/catalog/2026/konica-minolta-04-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 6,
        "sourcePage": 8
      },
      {
        "number": 5,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/konica-minolta-05.webp",
        "thumbnail": "/catalog/2026/konica-minolta-05-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 6,
        "sourcePage": 9
      },
      {
        "number": 6,
        "title": "Drum, developer & fuser units",
        "image": "/catalog/2026/konica-minolta-06.webp",
        "thumbnail": "/catalog/2026/konica-minolta-06-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 15,
        "sourcePage": 26
      },
      {
        "number": 7,
        "title": "Drum, developer & fuser units",
        "image": "/catalog/2026/konica-minolta-07.webp",
        "thumbnail": "/catalog/2026/konica-minolta-07-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 15,
        "sourcePage": 27
      },
      {
        "number": 8,
        "title": "Drum & developer units",
        "image": "/catalog/2026/konica-minolta-08.webp",
        "thumbnail": "/catalog/2026/konica-minolta-08-thumb.webp",
        "width": 1667,
        "height": 1588,
        "sourceSpread": 16,
        "sourcePage": 28
      }
    ]
  },
  {
    "slug": "ricoh",
    "name": "Ricoh",
    "pages": [
      {
        "number": 1,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/ricoh-01.webp",
        "thumbnail": "/catalog/2026/ricoh-01-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 7,
        "sourcePage": 10
      },
      {
        "number": 2,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/ricoh-02.webp",
        "thumbnail": "/catalog/2026/ricoh-02-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 7,
        "sourcePage": 11
      },
      {
        "number": 3,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/ricoh-03.webp",
        "thumbnail": "/catalog/2026/ricoh-03-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 8,
        "sourcePage": 12
      },
      {
        "number": 4,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/ricoh-04.webp",
        "thumbnail": "/catalog/2026/ricoh-04-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 8,
        "sourcePage": 13
      }
    ]
  },
  {
    "slug": "xerox",
    "name": "Xerox",
    "pages": [
      {
        "number": 1,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/xerox-01.webp",
        "thumbnail": "/catalog/2026/xerox-01-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 9,
        "sourcePage": 14
      },
      {
        "number": 2,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/xerox-02.webp",
        "thumbnail": "/catalog/2026/xerox-02-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 9,
        "sourcePage": 15
      },
      {
        "number": 3,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/xerox-03.webp",
        "thumbnail": "/catalog/2026/xerox-03-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 10,
        "sourcePage": 16
      },
      {
        "number": 4,
        "title": "Drum units",
        "image": "/catalog/2026/xerox-04.webp",
        "thumbnail": "/catalog/2026/xerox-04-thumb.webp",
        "width": 1667,
        "height": 543,
        "sourceSpread": 16,
        "sourcePage": 28
      },
      {
        "number": 5,
        "title": "Drum units",
        "image": "/catalog/2026/xerox-05.webp",
        "thumbnail": "/catalog/2026/xerox-05-thumb.webp",
        "width": 1668,
        "height": 973,
        "sourceSpread": 16,
        "sourcePage": 29
      }
    ]
  },
  {
    "slug": "canon",
    "name": "Canon",
    "pages": [
      {
        "number": 1,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/canon-01.webp",
        "thumbnail": "/catalog/2026/canon-01-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 10,
        "sourcePage": 17
      },
      {
        "number": 2,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/canon-02.webp",
        "thumbnail": "/catalog/2026/canon-02-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 11,
        "sourcePage": 18
      },
      {
        "number": 3,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/canon-03.webp",
        "thumbnail": "/catalog/2026/canon-03-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 11,
        "sourcePage": 19
      },
      {
        "number": 4,
        "title": "Drum units",
        "image": "/catalog/2026/canon-04.webp",
        "thumbnail": "/catalog/2026/canon-04-thumb.webp",
        "width": 1668,
        "height": 909,
        "sourceSpread": 16,
        "sourcePage": 29
      }
    ]
  },
  {
    "slug": "sharp",
    "name": "Sharp",
    "pages": [
      {
        "number": 1,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/sharp-01.webp",
        "thumbnail": "/catalog/2026/sharp-01-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 12,
        "sourcePage": 20
      },
      {
        "number": 2,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/sharp-02.webp",
        "thumbnail": "/catalog/2026/sharp-02-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 12,
        "sourcePage": 21
      },
      {
        "number": 3,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/sharp-03.webp",
        "thumbnail": "/catalog/2026/sharp-03-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 13,
        "sourcePage": 22
      }
    ]
  },
  {
    "slug": "toshiba",
    "name": "Toshiba",
    "pages": [
      {
        "number": 1,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/toshiba-01.webp",
        "thumbnail": "/catalog/2026/toshiba-01-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 13,
        "sourcePage": 23
      }
    ]
  },
  {
    "slug": "kyocera",
    "name": "Kyocera",
    "pages": [
      {
        "number": 1,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/kyocera-01.webp",
        "thumbnail": "/catalog/2026/kyocera-01-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 14,
        "sourcePage": 24
      },
      {
        "number": 2,
        "title": "Toner cartridge models",
        "image": "/catalog/2026/kyocera-02.webp",
        "thumbnail": "/catalog/2026/kyocera-02-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 14,
        "sourcePage": 25
      }
    ]
  },
  {
    "slug": "samsung",
    "name": "Samsung",
    "pages": [
      {
        "number": 1,
        "title": "Drum units",
        "image": "/catalog/2026/samsung-01.webp",
        "thumbnail": "/catalog/2026/samsung-01-thumb.webp",
        "width": 1668,
        "height": 249,
        "sourceSpread": 16,
        "sourcePage": 29
      }
    ]
  },
  {
    "slug": "company",
    "name": "Company & Introduction",
    "pages": [
      {
        "number": 1,
        "title": "Company introduction 1",
        "image": "/catalog/2026/company-01.webp",
        "thumbnail": "/catalog/2026/company-01-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 1,
        "sourcePage": null
      },
      {
        "number": 2,
        "title": "Company introduction 2",
        "image": "/catalog/2026/company-02.webp",
        "thumbnail": "/catalog/2026/company-02-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 1,
        "sourcePage": null
      },
      {
        "number": 3,
        "title": "Company introduction 3",
        "image": "/catalog/2026/company-03.webp",
        "thumbnail": "/catalog/2026/company-03-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 2,
        "sourcePage": null
      },
      {
        "number": 4,
        "title": "Company introduction 4",
        "image": "/catalog/2026/company-04.webp",
        "thumbnail": "/catalog/2026/company-04-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 2,
        "sourcePage": null
      },
      {
        "number": 5,
        "title": "Company introduction 5",
        "image": "/catalog/2026/company-05.webp",
        "thumbnail": "/catalog/2026/company-05-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 3,
        "sourcePage": null
      },
      {
        "number": 6,
        "title": "Company introduction 6",
        "image": "/catalog/2026/company-06.webp",
        "thumbnail": "/catalog/2026/company-06-thumb.webp",
        "width": 1668,
        "height": 2279,
        "sourceSpread": 3,
        "sourcePage": null
      },
      {
        "number": 7,
        "title": "Company introduction 7",
        "image": "/catalog/2026/company-07.webp",
        "thumbnail": "/catalog/2026/company-07-thumb.webp",
        "width": 1667,
        "height": 2279,
        "sourceSpread": 4,
        "sourcePage": null
      }
    ]
  }
];

export const findCatalogBrand = (slug: string) => catalogBrands.find((brand) => brand.slug === slug);
