import type { Product } from "@/data/products";

const GENERIC_MODEL_WORDS = new Set([
  "a",
  "and",
  "african",
  "application",
  "black",
  "bulk",
  "cartridge",
  "color",
  "colour",
  "compatible",
  "copier",
  "copy",
  "digital",
  "drum",
  "for",
  "high",
  "ink",
  "laser",
  "machine",
  "office",
  "parts",
  "powder",
  "printer",
  "printing",
  "press",
  "replacement",
  "series",
  "set",
  "toner",
  "unit",
  "use",
  "with"
]);

const CATEGORY_SLUGS: Record<string, string> = {
  "Copier Machine": "copier-machine",
  "Digital Press Ink": "digital-press-ink",
  "Developer Unit": "developer-unit",
  "Drum Unit": "drum-unit",
  "Fuser Unit": "fuser-unit",
  "Plotter Ink Cartridge": "plotter-ink-cartridge",
  "Toner Cartridge": "toner-cartridge",
  "Toner Powder": "toner-powder"
};

const CATEGORY_ALT_NAMES: Record<string, string> = {
  "Copier Machine": "copier machine",
  "Digital Press Ink": "HP Indigo digital press ink",
  "Developer Unit": "developer unit",
  "Drum Unit": "drum unit",
  "Fuser Unit": "fuser unit",
  "Plotter Ink Cartridge": "plotter ink cartridge",
  "Toner Cartridge": "toner cartridge",
  "Toner Powder": "toner powder"
};

function isHpIndigoInk(product: Product) {
  return product.category === "Digital Press Ink" && /hp\s*indigo|electro\s*ink|electroink/i.test(`${product.brand} ${product.name}`);
}

function getHpIndigoModelText(product: Product) {
  if (product.id === "1601829082310") {
    return "HP Indigo Q4132D 6000 7000 7900 8000 6K 7K 8K";
  }

  if (product.id === "1601827592845") {
    return "HP Indigo 3000-5900 Series 2";
  }

  return getProductModelTokens(product).join(" ");
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function uniqueTokens(tokens: string[]) {
  const seen = new Set<string>();
  return tokens.filter((token) => {
    const normalized = token.toLowerCase();
    if (seen.has(normalized)) {
      return false;
    }
    seen.add(normalized);
    return true;
  });
}

function normalizeToken(token: string) {
  return token.replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, "");
}

function isModelLikeToken(token: string) {
  const normalized = normalizeToken(token);
  if (!normalized) {
    return false;
  }

  const lower = normalized.toLowerCase();
  if (GENERIC_MODEL_WORDS.has(lower)) {
    return false;
  }

  const hasLetter = /[a-zA-Z]/.test(normalized);
  const hasNumber = /\d/.test(normalized);
  const isLongNumber = /^\d{3,}$/.test(normalized);
  const isPartPrefix = /^(tn|tk|npg|gpr|c-exv|cexv|dr|du|iu|dv|dk|mp|mpc|im|imc|dcc|dc|bhc|ct|ir|q|tfc|t-fc|apeos|apeosport|altalink|versalink|workcentre|docucentre|docuprint|bizhub)$/i.test(
    normalized
  );

  return (hasLetter && hasNumber) || isLongNumber || isPartPrefix;
}

export function getProductModelTokens(product: Product) {
  const rawTokens = product.name
    .replace(/[()]/g, " ")
    .split(/[\s,;:+]+/)
    .map(normalizeToken)
    .filter(Boolean);

  const modelTokens = rawTokens.filter(isModelLikeToken);
  const brandTokens = product.brand.split(/\s+/).map(normalizeToken).filter(Boolean);
  const selected = uniqueTokens([...brandTokens, ...modelTokens]).slice(0, 7);

  if (selected.length) {
    return selected;
  }

  return uniqueTokens([...brandTokens, product.category]).slice(0, 4);
}

export function getProductModelText(product: Product) {
  return getProductModelTokens(product).join(" ");
}

export function getProductTypeText(product: Product) {
  return CATEGORY_ALT_NAMES[product.category] ?? product.category.toLowerCase();
}

export function getProductCompatibleModels(product: Product) {
  const tokens = getProductModelTokens(product);
  const brandTokens = product.brand.split(/\s+/).map((token) => token.toLowerCase());
  const models = tokens.filter((token) => !brandTokens.includes(token.toLowerCase()));

  return models.length ? models.join(", ") : getProductModelText(product);
}

export function getProductPackageSummary(product: Product) {
  if (product.supplyType === "original" || product.supplyType === "equipment") {
    return `Minimum order: ${product.moq}. Listed reference price: ${product.price}. Confirm exact version, set contents, original packing, batch condition and shipping quotation before ordering.`;
  }
  const colorWords = [
    ["cyan", "cyan"],
    ["magenta", "magenta"],
    ["yellow", "yellow"],
    ["black", "black"],
    ["cmyk", "CMYK"],
    ["color", "color set"],
    ["colour", "color set"]
  ];
  const detectedColors = colorWords
    .filter(([keyword]) => product.name.toLowerCase().includes(keyword))
    .map(([, label]) => label);
  const colorText = detectedColors.length ? `Color: ${Array.from(new Set(detectedColors)).join(", ")}.` : "Color: confirm by model and order requirement.";
  const yieldText =
    product.category === "Copier Machine"
      ? "Configuration, meter count and accessories should be confirmed before quotation."
      : "Yield and page output depend on the confirmed machine series, product version and operating environment.";

  return `${colorText} ${yieldText} Regular MOQ is ${product.moq}; reference FOB price is ${product.price}. Export carton packing, label options and OEM/ODM packaging can be discussed for bulk orders.`;
}

export function getProductCanonicalSlug(product: Product) {
  if (product.id.startsWith("eve-")) {
    return product.slug;
  }

  if (product.id === "1601829082310") {
    return `hp-indigo-q4132d-6000-8000-series-digital-press-ink-${product.id}`;
  }

  if (product.id === "1601827592845") {
    return `hp-indigo-3000-5900-series2-digital-press-ink-${product.id}`;
  }

  const modelPart = slugify(getProductModelTokens(product).slice(0, 6).join(" "));
  const categoryPart = CATEGORY_SLUGS[product.category] ?? slugify(product.category);
  const base = [modelPart, categoryPart].filter(Boolean).join("-");
  const compactBase = base.split("-").slice(0, 10).join("-");

  return `${compactBase || categoryPart}-${product.id}`;
}

export function findProductByRouteSlug(slug: string, products: Product[]) {
  return products.find((product) => product.slug === slug || getProductCanonicalSlug(product) === slug);
}

export function getProductSeoTitle(product: Product) {
  if (product.supplyType === "original" || product.supplyType === "equipment") { return `${product.name} | EVE Toner`; }
  if (isHpIndigoInk(product)) {
    const modelText = getHpIndigoModelText(product);
    return `${modelText} Compatible HP Indigo ElectroInk Supplier | EVE Toner`;
  }

  const modelText = getProductModelText(product);
  return `${modelText} Compatible ${product.category} for ${product.brand} | EVE Toner`;
}

export function getProductMetaDescription(product: Product) {
  if (product.supplyType === "original" || product.supplyType === "equipment") { return product.summary; }
  if (isHpIndigoInk(product)) {
    const modelText = getHpIndigoModelText(product);
    return `Bulk supply of compatible ${modelText} HP Indigo ElectroInk for digital press buyers. Export packing, model confirmation, OEM/ODM support and fast inquiry response from EVE Toner.`;
  }

  const modelText = getProductModelText(product);
  const productType = getProductTypeText(product);
  const application = product.category === "Plotter Ink Cartridge" ? "plotter and wide-format printing applications" : `${product.brand} copiers`;

  return `Bulk supply of compatible ${modelText} ${productType} for ${application}. Stable quality, export packaging, OEM/ODM support and fast inquiry response from EVE Toner.`;
}

export function getProductLongDescription(product: Product) {
  if (product.supplyType === "original" || product.supplyType === "equipment") { return `${product.summary} ${product.features.join(". ")}. Please confirm the exact part code, regional version, packing and batch details with our team before ordering.`; }
  if (isHpIndigoInk(product)) {
    const modelText = getHpIndigoModelText(product);

    return `EVE Toner supplies compatible ${modelText} HP Indigo ink with a minimum order of 1 unit in the listed sales pack. Ink and HP Indigo spare parts can be quoted together: send part numbers or photos to confirm matching items and availability. Our professional technical team helps with press-specific compatibility checks, setup guidance and troubleshooting. Confirm your press model, ink code, color and machine configuration before use so we can identify any required preparation. Our focus is print quality comparable to original ink for the matched application; a small initial order lets you evaluate output on your own press and substrate. These are compatible alternatives, not original HP ink. Send your requirements and destination for a quotation.`;
  }

  const modelText = getProductModelText(product);
  const category = getProductTypeText(product);

  if (product.category === "Plotter Ink Cartridge") {
    return `This compatible ${modelText} ${category} is supplied by EVE Toner for plotter, DesignJet and wide-format printing buyers who need stable ink supply, practical MOQ and export-ready packing. Before quotation, our team can help confirm printer model, ink color, cartridge capacity, packaging method and order quantity. For bulk orders, customers can request product photos, sample confirmation, packing review and shipment inspection support. Share your plotter model, required color list, target market and expected quantity to receive a practical quotation, lead time and packing suggestion. This page helps overseas buyers quickly understand product application, matching points and inquiry information before purchasing.`;
  }

  return `This compatible ${modelText} ${category} is supplied by EVE Toner for ${product.brand} copier and printing applications. It is prepared for B2B buyers, copier dealers, service teams and importers who need stable supply, practical MOQ and export-ready packing. Before quotation, our team can help confirm model compatibility, color or part number requirements, packaging method and order quantity. For bulk orders, customers can request product photos, sample confirmation, factory testing information or shipment inspection support. Share your copier model, target market and expected quantity to receive a practical quotation, lead time and packing suggestion. This page is written to help overseas buyers quickly understand the product category, application, matching points and inquiry information needed before purchasing.`;
}

export function getProductImageAlt(product: Product, imageIndex?: number) {
  if (product.supplyType === "original" || product.supplyType === "equipment") { return `${product.name}${imageIndex ? ` image ${imageIndex}` : ""}`; }
  const modelText = getProductModelText(product);
  const category = getProductTypeText(product);
  if (isHpIndigoInk(product)) {
    const modelText = getHpIndigoModelText(product);
    const suffix = imageIndex ? ` image ${imageIndex}` : "";
    return `Compatible ${modelText} HP Indigo ElectroInk digital press ink${suffix}.`;
  }

  const colorSet = /cmyk|cyan|magenta|yellow|black|colour|color/i.test(product.name) ? " CMYK set" : "";
  const suffix = imageIndex ? ` image ${imageIndex}` : "";

  return `Compatible ${modelText} ${category}${colorSet}${suffix}.`;
}

export function getProductFaqs(product: Product) {
  if (product.supplyType === "original" || product.supplyType === "equipment") {
    return [
      { question: "What should I confirm before ordering?", answer: "Send the exact machine model, part code, color, regional version, quantity and destination. We will confirm availability and the matching version." },
      { question: "Can I request actual product photos?", answer: "Please request current batch photos, packing condition and set contents before confirming your order." },
      { question: "Does the listed price include shipping?", answer: "Request a current quotation for your quantity and destination, including shipping and packing requirements." }
    ];
  }
  const modelText = getProductModelText(product);
  const productType = getProductTypeText(product);

  return [
    {
      question: `Is this ${modelText} ${productType} compatible with my machine?`,
      answer: `Please send your copier model, part number, color requirement and destination market. EVE Toner will check the suitable version before quotation.`
    },
    {
      question: `Can EVE Toner support bulk orders and OEM/ODM packaging?`,
      answer: `Yes. Bulk supply, export carton packing, label options and OEM/ODM packaging can be discussed according to order quantity and market requirements.`
    },
    {
      question: `What should I provide before requesting a quote?`,
      answer: `Please provide the model code, product type, quantity, target country, preferred packing method and any sample or inspection requirements.`
    }
  ];
}
