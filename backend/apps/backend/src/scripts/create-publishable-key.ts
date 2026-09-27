import { MedusaContainer } from "@medusajs/framework";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";

/**
 * Create (or reuse) a publishable API key so the storefront can read
 * products, collections, regions etc. from the Medusa store API.
 *
 *   npx medusa exec ./src/scripts/create-publishable-key.ts
 */
export default async function createPublishableKey({ container }: { container: MedusaContainer }) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const apiKeyModule = container.resolve(Modules.API_KEY);

  const existing = await apiKeyModule.listApiKeys({ type: "publishable" });
  const key = existing[0];
  if (key) {
    logger.info(`Reusing existing publishable key: ${key.id} — token=${key.token}`);
    return;
  }

  const created = await apiKeyModule.createApiKeys([
    { title: "Bazzaro storefront", type: "publishable", created_by: "seed" },
  ]);
  const pub = created[0];
  logger.info(`Created publishable key: ${pub.id} — token=${pub.token}`);
}
