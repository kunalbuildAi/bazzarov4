import { MedusaContainer } from "@medusajs/framework";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";
import {
  createRegionsWorkflow,
  updateStoresWorkflow,
} from "@medusajs/medusa/core-flows";

/**
 * Enables Indian rupees without rebuilding the catalog. Safe to run again.
 */
export default async function addInr({ container }: { container: MedusaContainer }) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);

  const { data: stores } = await query.graph({
    entity: "store",
    fields: ["id", "supported_currencies.currency_code", "supported_currencies.is_default"],
  });

  for (const store of stores) {
    const supportedCurrencies = store.supported_currencies ?? [];
    if (supportedCurrencies.some((currency: { currency_code?: string }) => currency.currency_code === "inr")) {
      continue;
    }

    await updateStoresWorkflow(container).run({
      input: {
        selector: { id: store.id },
        update: {
          supported_currencies: [
            ...supportedCurrencies.map((currency: { currency_code?: string; is_default?: boolean }) => ({
              currency_code: currency.currency_code,
              is_default: currency.is_default,
            })),
            { currency_code: "inr", is_default: false },
          ],
        },
      },
    });
  }

  const { data: regions } = await query.graph({
    entity: "region",
    fields: ["id", "currency_code"],
  });

  if (!regions.some((region) => region.currency_code === "inr")) {
    await createRegionsWorkflow(container).run({
      input: {
        regions: [
          {
            name: "India",
            currency_code: "inr",
            countries: ["in"],
            payment_providers: ["pp_system_default"],
          },
        ],
      },
    });
  }

  logger.info("INR is enabled and the India region is ready.");
}
