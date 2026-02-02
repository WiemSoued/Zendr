import { number } from "zod";

export type Package = {
  quantity: number;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    length: number;
  };
};
