export const LAUNCH_VARIANT_IDS: Record<string, string> = {
  ivory: "70460856434722",
  blush: "70527485411362",
  oat: "70527485444130",
  camel: "70527485476898",
  grey: "70460856467490",
  coral: "70527485509666",
};

export function isLaunched(): boolean {
  if (typeof window !== "undefined" && window.location.search.includes("launch=preview")) {
    return true;
  }
  const LAUNCH_DATE = new Date("2026-12-29T00:00:00-06:00").getTime();
  return Date.now() >= LAUNCH_DATE;
}

export function getShopifyCartUrl(colorId: string, quantity: number = 1): string {
  const normalizedColor = colorId.toLowerCase().trim();
  const variantId = LAUNCH_VARIANT_IDS[normalizedColor] || LAUNCH_VARIANT_IDS.camel;
  return `https://getwrapped-store.myshopify.com/cart/${variantId}:${quantity}`;
}
