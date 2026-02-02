import { Carrier } from "../types/carriers.type";
import { Shipment } from "../types/shipement.type";

function calculateVolume(pkg: Shipment["packages"][number]): number {
  return pkg.dimensions.width * pkg.dimensions.height * pkg.dimensions.length;
}

export const FEDEX: Carrier = {
  name: "FEDEX",
  deliveryTime: 1,
  envImpact: 11,

  eligible(shipment: Shipment): boolean {
    const totalWeight = this.weightCalculator(shipment);
    if (totalWeight >= 250) {
      return false;
    }

    return shipment.packages.every((pkg) => calculateVolume(pkg) <= 2000);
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
    return totalWeight * 33;
  },
};
