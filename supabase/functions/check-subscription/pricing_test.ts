// Read-only verification of current Free/Pro prices and grandfathered access.
import "https://deno.land/std@0.224.0/dotenv/load.ts";
import { assertEquals, assert } from "https://deno.land/std@0.224.0/assert/mod.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { PRO_PRICES, PRO_AMOUNTS, PRICE_TO_TIER } from "../_shared/subscription-policy.ts";

const PRO_PRODUCT_ID = "prod_UEROAe01UbaEpK";
const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");

for (const interval of ["month", "year"] as const) {
  Deno.test({
    name: `Stripe pricing: Pro ${interval} costs ${PRO_AMOUNTS[interval]} EUR cents`,
    ignore: !stripeKey,
    fn: async () => {
      if (!stripeKey) return;
      const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" });
      const price = await stripe.prices.retrieve(PRO_PRICES[interval]);
      assert(price.active);
      assertEquals(price.unit_amount, PRO_AMOUNTS[interval]);
      assertEquals(price.currency, "eur");
      assertEquals(price.recurring?.interval, interval);
      assertEquals(typeof price.product === "string" ? price.product : price.product.id, PRO_PRODUCT_ID);
    },
  });
}

Deno.test("Pricing map: current and grandfathered paid prices all grant Pro", () => {
  for (const id of [PRO_PRICES.month, PRO_PRICES.year, "price_1TPM56PJefLcxc6CzfD5CUaS", "price_1TPQ1oPJefLcxc6CTI4Hf42E", "price_1TFyVKPJefLcxc6Cn1iwdSTk", "price_1TPM5RPJefLcxc6Cap03GhJm"]) assertEquals(PRICE_TO_TIER[id], "pro");
  assertEquals(PRICE_TO_TIER["price_unknown_xyz"], undefined);
});
