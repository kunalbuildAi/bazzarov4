import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { locations } from "../lib/data/locations.ts";
import { getAllFaqItems } from "../lib/data/faq.ts";

const source = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("all existing location routes remain, without unverified addresses or hours", () => {
  assert.deepEqual(locations.map(l => l.slug), ["mumbai", "bengaluru", "new-delhi", "online-flagship"]);
  for (const location of locations) {
    assert.equal(location.phone, "hello@bazzaro.in");
    assert.equal(location.postcode, "");
    assert.match(location.address, /confirm/i);
    assert.match(location.hours, /confirm|paused/i);
  }
  const page = source("src/pages/location/[city].astro");
  assert.doesNotMatch(page, /JewelryStore|PostalAddress|openingHours|telephone|BAZZARO Atelier Salon/);
  assert.match(page, /jsonLd=\{\[breadcrumbs\]\}/);
});

test("contact does not direct buyers to an unverified number or inactive inquiry form", () => {
  const view = source("components/pages/ContactPageView.tsx");
  assert.match(view, /href="mailto:hello@bazzaro\.in"/);
  assert.doesNotMatch(view, /wa\.me|919999999999|<ContactForm|<form|gifting@bazzaro\.in|dispatched daily/i);
  assert.match(view, /Online checkout is temporarily paused/);
});

test("shipping and FAQs preserve the threshold and seven-day policy without courier or timing guarantees", () => {
  const shipping = source("components/pages/ShippingPageView.tsx");
  assert.match(shipping, /above ₹999\. ₹99 shipping at ₹999 or below/);
  assert.match(shipping, /within 7 days of delivery/);
  assert.match(shipping, /Online checkout is temporarily paused/);
  const faq = getAllFaqItems();
  assert.match(faq.find(item => item.q === "What are the shipping fees across India?").a, /above ₹999; ₹99 applies at ₹999 or below/);
  assert.match(faq.find(item => item.q === "What is the BAZZARO returns policy?").a, /7-day exchange or store-credit/);
  for (const copy of [shipping, faq.map(item => item.a).join("\n")]) {
    assert.doesNotMatch(copy, /Blue\s?Dart|Delhivery|100% Insured|fully insured|[0-9]+[–-][0-9]+ business days|WhatsApp desk|24 to 48 hours/i);
  }
});

test("shop and shared Organization copy do not certify unverified material", () => {
  for (const path of ["components/shop/ShopPageView.tsx", "src/pages/shop.astro", "src/layouts/Layout.astro"]) {
    assert.doesNotMatch(source(path), /316L surgical|organic canvas|waterproof|18oz/i);
  }
  const organization = source("lib/jsonld.ts").split("export function organizationJsonLd()")[1].split("export function websiteJsonLd()")[0];
  assert.match(organization, /gold-tone earrings and printed canvas tote bags/);
  assert.doesNotMatch(organization, /316L|stainless steel|waterproof|organic/i);
});
