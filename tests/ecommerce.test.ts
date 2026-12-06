import test from "node:test";
import assert from "node:assert/strict";

import {
  ECOMMERCE_DOMAINS,
  getEcommerceFamily,
  isAmazonEcommerceHost,
  isEbayEcommerceHost,
  isKnownEcommerceHost,
} from "../src/lib/matching/ecommerce.ts";

test("includes core international Amazon and eBay domains", () => {
  assert.ok(ECOMMERCE_DOMAINS.includes("amazon.com"));
  assert.ok(ECOMMERCE_DOMAINS.includes("amazon.co.uk"));
  assert.ok(ECOMMERCE_DOMAINS.includes("amazon.co.jp"));
  assert.ok(ECOMMERCE_DOMAINS.includes("ebay.com"));
  assert.ok(ECOMMERCE_DOMAINS.includes("ebay.de"));
  assert.ok(ECOMMERCE_DOMAINS.includes("ebay.com.au"));
});

test("detects known ecommerce hosts across Amazon and eBay", () => {
  assert.equal(isKnownEcommerceHost("amazon.com"), true);
  assert.equal(isKnownEcommerceHost("smile.amazon.co.uk"), true);
  assert.equal(isKnownEcommerceHost("www.amazon.in"), true);
  assert.equal(isKnownEcommerceHost("ebay.com"), true);
  assert.equal(isKnownEcommerceHost("m.ebay.com.au"), true);
  assert.equal(isKnownEcommerceHost("checkout.ebay.co.uk"), true);
  assert.equal(isKnownEcommerceHost("shop.example.com"), false);
});

test("detects Allegro marketplaces and groups their regional domains", () => {
  for (const domain of [
    "allegro.pl",
    "allegro.cz",
    "allegro.sk",
    "allegro.hu",
  ]) {
    assert.ok(ECOMMERCE_DOMAINS.includes(domain));
    assert.equal(isKnownEcommerceHost(`www.${domain}`), true);
    assert.equal(getEcommerceFamily(domain), "allegro");
  }
  assert.equal(getEcommerceFamily("allegro.example"), null);
});

test("classifies Amazon/eBay hosts using ecommerceDomainFamilyMap domains", () => {
  assert.equal(isAmazonEcommerceHost("www.amazon.com.au"), true);
  assert.equal(isAmazonEcommerceHost("smile.amazon.co.uk"), true);
  assert.equal(isAmazonEcommerceHost("www.ebay.com.au"), false);

  assert.equal(isEbayEcommerceHost("www.ebay.com.au"), true);
  assert.equal(isEbayEcommerceHost("checkout.ebay.de"), true);
  assert.equal(isEbayEcommerceHost("www.amazon.com.au"), false);
});
