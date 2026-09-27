const fs = require('fs');
const path = require('path');

const sortedListPath = path.join(process.cwd(), 'sorted_products', 'sorted-list.json');
const products = JSON.parse(fs.readFileSync(sortedListPath, 'utf8'));

// -------------------------------------------------------------
// 1. GENERATE lib/data/products.ts
// -------------------------------------------------------------
const frontendProductsCode = `import { Product } from "@/lib/types";
import { medusaEnabled, fetchMedusaProducts } from "@/lib/medusa";

const oneSize = ["One Size"];

export const products: Product[] = ${JSON.stringify(
  products.map((p) => ({
    slug: p.slug,
    name: p.name,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    currency: p.currency,
    categorySlug: p.categorySlug,
    subCategorySlug: p.subCategorySlug,
    brandSlug: p.brandSlug,
    description: p.description,
    details: p.details,
    material: p.material,
    dimensions: p.dimensions,
    sizes: p.sizes,
    colors: p.colors,
    imageTone: p.imageTone,
    isNew: p.isNew,
    isSale: p.isSale,
    stock: p.stock,
    rating: p.rating,
    reviewCount: p.reviewCount,
    bestFor: p.bestFor,
    seoTitle: p.seo.title,
    seoDescription: p.seo.description,
    keywords: p.seo.keywords,
  })),
  null,
  2
)};

export const designTotes: Product[] = products.filter((p) => p.brandSlug === "bazzaro-studio" && p.subCategorySlug === "everyday" && p.slug.endsWith("-tote") && p.price <= 3199);

export function toInrPrice(usdPrice: number): number {
  const base = Math.round((usdPrice * 50) / 100) * 100;
  return base > 0 ? base - 1 : 999;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string, subCategorySlug?: string): Product[] {
  return products.filter(
    (p) =>
      p.categorySlug === categorySlug &&
      (!subCategorySlug || p.subCategorySlug === subCategorySlug)
  );
}

export function getProductsByBrand(brandSlug: string): Product[] {
  return products.filter((p) => p.brandSlug === brandSlug);
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.isNew);
}

export function getSaleProducts(): Product[] {
  return products.filter((p) => p.isSale);
}

// ---------------------------------------------------------------------------
// Medusa-backed accessors. When NEXT_PUBLIC_MEDUSA_BACKEND_URL is set, these
// read from the backend instead of the static array above. Pages call these
// async variants; they return static data as a fallback so the site never
// depends on the backend being up.
// ---------------------------------------------------------------------------
export async function getProductsAsync(): Promise<Product[]> {
  if (!medusaEnabled) return products;
  const remote = await fetchMedusaProducts();
  return remote.length ? remote : products;
}

export async function getProductAsync(slug: string): Promise<Product | undefined> {
  const list = await getProductsAsync();
  return list.find((p) => p.slug === slug);
}

export async function getProductsByCategoryAsync(
  categorySlug: string,
  subCategorySlug?: string
): Promise<Product[]> {
  const list = await getProductsAsync();
  return list.filter(
    (p) =>
      p.categorySlug === categorySlug &&
      (!subCategorySlug || p.subCategorySlug === subCategorySlug)
  );
}

export async function getProductsByBrandAsync(brandSlug: string): Promise<Product[]> {
  const list = await getProductsAsync();
  return list.filter((p) => p.brandSlug === brandSlug);
}
`;

fs.writeFileSync(path.join(process.cwd(), 'lib', 'data', 'products.ts'), frontendProductsCode, 'utf8');
console.log('Successfully updated lib/data/products.ts with 49 sorted products and full SEO.');

// -------------------------------------------------------------
// 2. GENERATE backend/apps/backend/src/scripts/seed-bazzaro.ts
// -------------------------------------------------------------
function mapSubCategoryToSize(subCategory) {
  switch (subCategory) {
    case 'mini': return 'Mini';
    case 'everyday': return 'Everyday';
    case 'work-laptop': return 'Work & Laptop';
    case 'weekender': return 'Weekender';
    default: return 'Everyday';
  }
}

const backendProducts = products.map((p) => ({
  slug: p.slug,
  title: p.name,
  material: p.categorySlug,
  size: mapSubCategoryToSize(p.subCategorySlug),
  brand: p.brandSlug,
  price: p.price,
  compareAt: p.compareAtPrice,
  colors: p.colors,
  description: p.description,
  details: p.details,
  metadata: {
    material: p.material,
    dimensions: p.dimensions,
    seo_title: p.seo.title,
    seo_description: p.seo.description,
    keywords: p.seo.keywords.join(', '),
    canonical_url: p.seo.canonicalUrl,
    details: p.details
  }
}));

const seedScriptContent = `import { MedusaContainer } from "@medusajs/framework";
import {
  ContainerRegistrationKeys,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils";
import {
  createProductCategoriesWorkflow,
  createCollectionsWorkflow,
  createProductTypesWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createInventoryLevelsWorkflow,
  deleteCollectionsWorkflow,
  deleteProductCategoriesWorkflow,
  deleteProductsWorkflow,
  deleteProductTypesWorkflow,
} from "@medusajs/medusa/core-flows";

// ---------------------------------------------------------------------------
// Catalog data (mirrors the Next.js storefront's lib/data/*.ts & sorted_products)
// ---------------------------------------------------------------------------

const SIZES = ["Mini", "Everyday", "Work & Laptop", "Weekender"] as const;

const MATERIALS = [
  { slug: "canvas", name: "Canvas" },
  { slug: "leather", name: "Leather" },
  { slug: "jute-eco", name: "Jute & Eco" },
  { slug: "nylon-technical", name: "Nylon & Technical" },
];

const BRANDS = [
  { slug: "bazzaro-studio", name: "BAZZARO Studio" },
  { slug: "north-atelier", name: "North Atelier" },
  { slug: "terra-weave", name: "Terra & Weave" },
  { slug: "voyage-technical", name: "Voyage Technical" },
];

function sizeSlug(size: string) {
  return size.toLowerCase().replace(/ & /g, "-").replace(/\\s+/g, "-");
}

interface RawProduct {
  slug: string;
  title: string;
  material: string;
  size: (typeof SIZES)[number];
  brand: string;
  price: number;
  compareAt?: number;
  colors: string[];
  description: string;
  details: string[];
  metadata: Record<string, unknown>;
}

const PRODUCTS: RawProduct[] = ${JSON.stringify(backendProducts, null, 2)};

const COLLECTIONS = [
  {
    slug: "new-in",
    name: "New In",
    description: "The latest BAZZARO Studio art totes and seasonal drops.",
    productSlugs: ${JSON.stringify(products.filter(p => p.isNew).map(p => p.slug))}
  },
  {
    slug: "the-leather-edit",
    name: "The Leather Edit",
    description: "Full-grain Italian calfskin and pebbled leather totes.",
    productSlugs: ${JSON.stringify(products.filter(p => p.categorySlug === 'leather').map(p => p.slug))}
  },
  {
    slug: "everyday-essentials",
    name: "Everyday Essentials",
    description: "Our do-it-all totes sized for daily life across all materials.",
    productSlugs: ${JSON.stringify(products.filter(p => p.subCategorySlug === 'everyday').map(p => p.slug))}
  },
  {
    slug: "the-weekender-edit",
    name: "The Weekender Edit",
    description: "Oversized travel and weekender duffle totes for getaways.",
    productSlugs: ${JSON.stringify(products.filter(p => p.subCategorySlug === 'weekender').map(p => p.slug))}
  },
  {
    slug: "the-eco-edit",
    name: "The Eco Edit",
    description: "Hand-woven natural golden jute and recycled cotton totes.",
    productSlugs: ${JSON.stringify(products.filter(p => p.categorySlug === 'jute-eco').map(p => p.slug))}
  }
];

// ---------------------------------------------------------------------------

export default async function seedBazzaro({ container }: { container: MedusaContainer }) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);

  // Clean up Medusa's bundled demo catalog so the storefront only shows totes.
  logger.info("Removing old catalog...");
  const { data: demoProducts } = await query.graph({ entity: "product", fields: ["id"] });
  if (demoProducts.length) {
    await deleteProductsWorkflow(container).run({ input: { ids: demoProducts.map((p) => p.id) } });
  }
  const { data: demoCategories } = await query.graph({
    entity: "product_category",
    fields: ["id", "parent_category_id"],
  });
  const demoChildCategories = demoCategories.filter((c) => c.parent_category_id);
  const demoParentCategories = demoCategories.filter((c) => !c.parent_category_id);
  if (demoChildCategories.length) {
    await deleteProductCategoriesWorkflow(container).run({ input: demoChildCategories.map((c) => c.id) });
  }
  if (demoParentCategories.length) {
    await deleteProductCategoriesWorkflow(container).run({ input: demoParentCategories.map((c) => c.id) });
  }
  const { data: demoCollections } = await query.graph({ entity: "product_collection", fields: ["id"] });
  if (demoCollections.length) {
    await deleteCollectionsWorkflow(container).run({ input: { ids: demoCollections.map((c) => c.id) } });
  }
  const { data: demoTypes } = await query.graph({ entity: "product_type", fields: ["id"] });
  if (demoTypes.length) {
    await deleteProductTypesWorkflow(container).run({ input: { ids: demoTypes.map((t) => t.id) } });
  }

  // Reuse infra created by Medusa's initial-data-seed migration.
  const { data: salesChannels } = await query.graph({ entity: "sales_channel", fields: ["id"] });
  const defaultSalesChannel = salesChannels[0];
  const { data: shippingProfiles } = await query.graph({ entity: "shipping_profile", fields: ["id"] });
  const shippingProfile = shippingProfiles[0];

  // An INR region so the storefront can check out in Indian Rupees.
  logger.info("Seeding INR region...");
  const { data: existingRegions } = await query.graph({ entity: "region", fields: ["id", "currency_code"] });
  let usRegionId = existingRegions.find((r) => r.currency_code === "inr")?.id;
  if (!usRegionId) {
    const { result } = await createRegionsWorkflow(container).run({
      input: { regions: [{ name: "India", currency_code: "inr", countries: ["in"], payment_providers: ["pp_system_default"] }] },
    });
    usRegionId = result[0]?.id;
  }

  // Brands, modeled as Product Types (Medusa has no native Brand entity).
  logger.info("Seeding brands (as product types)...");
  const { result: typeResult } = await createProductTypesWorkflow(container).run({
    input: { product_types: BRANDS.map((b) => ({ value: b.name })) },
  });
  const typeIdByBrand = Object.fromEntries(BRANDS.map((b, i) => [b.slug, typeResult[i].id]));

  // Categories: material (parent) > size (child).
  logger.info("Seeding categories...");
  const { result: parentCats } = await createProductCategoriesWorkflow(container).run({
    input: { product_categories: MATERIALS.map((m) => ({ name: m.name, handle: m.slug, is_active: true })) },
  });
  const parentIdByMaterial = Object.fromEntries(MATERIALS.map((m, i) => [m.slug, parentCats[i].id]));

  const childInputs = MATERIALS.flatMap((m) =>
    SIZES.map((size) => ({
      name: size,
      handle: \`\${m.slug}-\${sizeSlug(size)}\`,
      is_active: true,
      parent_category_id: parentIdByMaterial[m.slug],
    }))
  );
  const { result: childCats } = await createProductCategoriesWorkflow(container).run({
    input: { product_categories: childInputs },
  });
  const childIdByKey = Object.fromEntries(
    MATERIALS.flatMap((m) => SIZES.map((size) => [\`\${m.slug}:\${size}\`, childCats.find((c) => c.handle === \`\${m.slug}-\${sizeSlug(size)}\`)!.id]))
  );

  // Products.
  logger.info(\`Seeding \${PRODUCTS.length} products with full SEO and pricing...\`);
  const { result: createdProducts } = await createProductsWorkflow(container).run({
    input: {
      products: PRODUCTS.map((p) => ({
        title: p.title,
        handle: p.slug,
        description: p.description,
        status: ProductStatus.PUBLISHED,
        category_ids: [childIdByKey[\`\${p.material}:\${p.size}\`]],
        type_id: typeIdByBrand[p.brand],
        shipping_profile_id: shippingProfile.id,
        metadata: {
          ...p.metadata,
          details: p.details,
          ...(p.compareAt ? { compareAtPrice: String(p.compareAt * 100) } : {})
        },
        options: [{ title: "Color", values: p.colors }],
        variants: p.colors.map((color) => ({
          title: color,
          sku: \`\${p.slug}-\${color}\`.toUpperCase().replace(/\\s+/g, "-"),
          options: { Color: color },
          prices: [
            { amount: p.price * 100, currency_code: "inr" },
          ],
        })),
        sales_channels: [{ id: defaultSalesChannel.id }],
      })),
    },
  });
  const productIdByHandle = Object.fromEntries(createdProducts.map((p) => [p.handle, p.id]));
  logger.info("Finished seeding products.");

  // Collections.
  logger.info("Seeding collections...");
  const { result: collectionResult } = await createCollectionsWorkflow(container).run({
    input: { collections: COLLECTIONS.map((c) => ({ title: c.name, handle: c.slug, metadata: { description: c.description } })) },
  });

  const productModuleService = container.resolve(Modules.PRODUCT);
  for (const c of COLLECTIONS) {
    const collection = collectionResult.find((r) => r.handle === c.slug)!;
    const productIds = c.productSlugs.map((slug) => productIdByHandle[slug]).filter(Boolean);
    if (productIds.length > 0) {
      await productModuleService.updateProducts({ id: productIds }, { collection_id: collection.id });
    }
  }
  logger.info("Finished seeding collections.");

  // Inventory: stock everything generously.
  logger.info("Seeding inventory levels...");
  const { data: stockLocations } = await query.graph({ entity: "stock_location", fields: ["id"] });
  const stockLocation = stockLocations[0];
  const { data: inventoryItems } = await query.graph({ entity: "inventory_item", fields: ["id"] });
  await createInventoryLevelsWorkflow(container).run({
    input: {
      inventory_levels: inventoryItems.map((item) => ({
        location_id: stockLocation.id,
        stocked_quantity: 1000,
        inventory_item_id: item.id,
      })),
    },
  });
  logger.info("Finished seeding inventory levels.");

  logger.info(\`Bazzaro seed complete: \${PRODUCTS.length} products, \${MATERIALS.length} categories, \${COLLECTIONS.length} collections, \${BRANDS.length} brands. US region: \${usRegionId}\`);
}
`;

const seedPath = path.join(process.cwd(), 'backend', 'apps', 'backend', 'src', 'scripts', 'seed-bazzaro.ts');
fs.writeFileSync(seedPath, seedScriptContent, 'utf8');
console.log('Successfully updated backend/apps/backend/src/scripts/seed-bazzaro.ts with all 49 products, metadata, and collections.');
