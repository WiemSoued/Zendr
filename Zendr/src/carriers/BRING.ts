import { Carrier } from "../types/carriers.type";
import { Shipment } from "../types/shipement.type";

export const BRING: Carrier = {
  name: "BRING",
  deliveryTime: 2,
  envImpact: 7,

  eligible(shipment: Shipment): boolean {
    /**
     * The maximum wight of the package should be between 20Kg and 300Kg
     */
    return shipment.packages.every((pkg) => pkg.weight <= 300 && pkg.weight>=20);
  },

  /**
   * @param shipment
   * @returns Weight of the shipement
   */
  weightCalculator(shipment: Shipment): number {
    return shipment.packages.reduce(
      (sum, pkg) => sum + pkg.weight * pkg.quantity,
      0,
    );
  },

  /**
   *
   * @param shipment
   * @returns Totale cost of the shipement
   */
  costCalculator(shipment: Shipment): number {
    const totalWeight = this.weightCalculator(shipment);
    return totalWeight * 15;
  },
};
