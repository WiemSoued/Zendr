import { Shipment } from "./shipement.type";

export interface Carrier {
  name: string;
  deliveryTime: number;
  envImpact: number;

  eligible(shipment: Shipment): boolean;
  costCalculator(shipment: Shipment): number;
  weightCalculator(shipment: Shipment): number;

}
