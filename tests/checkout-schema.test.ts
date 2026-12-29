import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { checkoutSchema } from "../src/lib/checkout";

const base = {
  requestKey: "b5a2c2d4-8e17-4b9b-a2f1-0f47a5f2d5a1",
  expectedTotal: 1000,
  items: [{ productId: 1, quantity: 1 }],
  fullName: "آزمایش کاربر",
  phone: "09131147897",
  deliveryMethod: "ship" as const,
  address: "اصفهان، خیابان نمونه، پلاک ۱",
  receiptImage: "data:image/png;base64,aGVsbG8=",
};

describe("checkout postal code", () => {
  it("accepts a ten-digit Persian postal code and normalizes it", () => {
    const result = checkoutSchema.safeParse({ ...base, postalCode: "۸۱۵۶۷۳۴۵۲۱" });
    assert.equal(result.success, true);
    if (result.success) assert.equal(result.data.postalCode, "8156734521");
  });

  it("rejects shipping without a postal code", () => {
    assert.equal(checkoutSchema.safeParse(base).success, false);
  });

  it("rejects a postal code with fewer than ten digits", () => {
    assert.equal(checkoutSchema.safeParse({ ...base, postalCode: "۱۲۳۴۵۶۷۸۹" }).success, false);
  });

  it("does not require a postal code for in-store pickup", () => {
    const { address: _address, ...rest } = base;
    const result = checkoutSchema.safeParse({ ...rest, deliveryMethod: "pickup" });
    assert.equal(result.success, true);
  });
});
