import { Package } from "./package.type";

export type Shipment = {
  originAddress: {
    country: string;
  };
  destinationAddress: {
    country: string;
  };

  packages: Package[];
};
