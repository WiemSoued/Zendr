import { Carrier } from "../types/carriers.type";
import { Shipment } from "../types/shipement.type";

export const DSV: Carrier = {
  name: "DSV",
  deliveryTime: 5,
  envImpact: 1,

  eligible(shipment: Shipment): boolean {
    /*
    The originAddress must be in Sweden
     */
    if (shipment.originAddress.country !== "SE") {
      return false;
    }

    /**
     * The maximum wight of the package should not surpass 100Kg
     */
    return shipment.packages.every((pkg) => pkg.weight <= 100);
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
   * @param shipment
   * @returns Totale cost of the shipement
   */
  costCalculator(shipment: Shipment): number {
    const totalWeight = this.weightCalculator(shipment);
    return totalWeight * 20;
  },
};
