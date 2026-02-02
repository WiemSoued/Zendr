import { DHL } from "../carriers/DHL";

  describe("Eligibility", () => {
    it("rejects DHL when origin is not SE", () => {
      const shipment: any = {
        originAddress: { country: "TN" },
        destinationAddress: { country: "SE" },
        packages: [{ quantity: 1, weight: 10, dimensions: { width: 1, height: 1, length: 1 } }],
      };
      expect(DHL.eligible(shipment)).toBe(false);
    });

    it("accepts DHL when origin is SE", () => {
      const shipment: any = {
        originAddress: { country: "SE" },
        destinationAddress: { country: "NO" },
        packages: [{ quantity: 1, weight: 10, dimensions: { width: 30, height: 30, length: 30 } }],
      };
      expect(DHL.eligible(shipment)).toBe(true);
    });

    it("rejects when weight exceeds 200kg", () => {
      const shipment: any = {
        originAddress: { country: "SE" },
        destinationAddress: { country: "NO" },
        packages: [{ quantity: 1, weight: 75, dimensions: { width: 30, height: 30, length: 30 } }],
      };
      expect(DHL.eligible(shipment)).toBe(false);
    });

    it("handles null shipment", () => {
      expect(DHL.eligible(null as any)).toBe(false);
    });
  });
