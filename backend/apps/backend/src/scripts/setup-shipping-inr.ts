import { MedusaContainer } from "@medusajs/framework";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";
import {
  createServiceZonesWorkflow,
  createShippingOptionsWorkflow,
} from "@medusajs/medusa/core-flows";

export default async function setupShippingInr({ container }: { container: MedusaContainer }) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);

  // 1. Get Fulfillment Set
  const { data: fulfillmentSets } = await query.graph({
    entity: "fulfillment_set",
    fields: ["id", "name", "service_zones.id", "service_zones.name", "service_zones.geo_zones.country_code"],
  });

  const fuset = fulfillmentSets[0];
  if (!fuset) {
    logger.error("No fulfillment set found");
    return;
  }

  // 2. Get Shipping Profile
  const { data: shippingProfiles } = await query.graph({
    entity: "shipping_profile",
    fields: ["id", "type"],
  });

  const profile = shippingProfiles[0];
  if (!profile) {
    logger.error("No shipping profile found");
    return;
  }

  // 3. Find or Create India Service Zone
  let indiaServiceZone = fuset.service_zones?.find((sz: { geo_zones?: { country_code?: string }[] }) =>
    sz.geo_zones?.some((gz) => gz.country_code === "in")
  );

  if (!indiaServiceZone) {
    logger.info("Creating India service zone...");
    const { result: createdZones } = await createServiceZonesWorkflow(container).run({
      input: {
        data: [
          {
            name: "India",
            fulfillment_set_id: fuset.id,
            geo_zones: [
              {
                type: "country",
                country_code: "in",
              },
            ],
          },
        ],
      },
    });
    indiaServiceZone = createdZones[0];
  }

  logger.info(`Using service zone: ${indiaServiceZone.id}`);

  // 4. Create Shipping Options for India
  const { data: existingOptions } = await query.graph({
    entity: "shipping_option",
    fields: ["id", "name", "service_zone_id"],
  });

  const hasIndiaStandard = existingOptions?.some(
    (so: { service_zone_id?: string; name?: string }) =>
      so.service_zone_id === indiaServiceZone.id && so.name === "Standard Shipping"
  );

  if (!hasIndiaStandard) {
    logger.info("Creating shipping options for India...");
    await createShippingOptionsWorkflow(container).run({
      input: [
        {
          name: "Standard Shipping",
          service_zone_id: indiaServiceZone.id,
          shipping_profile_id: profile.id,
          provider_id: "manual_manual",
          price_type: "flat",
          type: {
            label: "Standard",
            description: "Standard delivery across India (5–7 days)",
            code: "standard",
          },
          prices: [
            {
              amount: 14900,
              currency_code: "inr",
            },
          ],
        },
        {
          name: "Free Shipping",
          service_zone_id: indiaServiceZone.id,
          shipping_profile_id: profile.id,
          provider_id: "manual_manual",
          price_type: "flat",
          type: {
            label: "Free",
            description: "Free shipping for orders over ₹2,999",
            code: "free",
          },
          prices: [
            {
              amount: 0,
              currency_code: "inr",
            },
          ],
        },
      ],
    });
    logger.info("India shipping options created successfully.");
  } else {
    logger.info("India shipping options already exist.");
  }
}
