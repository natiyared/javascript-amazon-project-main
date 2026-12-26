import { formatCurrency } from "../../scripts/utils/money.js";
describe("test suite: formatCurrency", () => {
  describe("rounding", () => {
    it("converting cents to dollars...", () => {
      expect(formatCurrency(2000)).toEqual("20.00");
    });

    it("work with zero values...", () => {
      expect(formatCurrency(0)).toEqual("0.00");
    });

    it("work with decimal values...", () => {
      expect(formatCurrency(2000.5)).toEqual("20.01");
    });

    it("round upto the nearest cent...", () => {
      expect(formatCurrency(2000.4)).toEqual("20.00");
    });
  });
});
