import { Router } from "express";
import { ShipmentSchema } from "../validation/shipement.validator";
import { DHL } from "../carriers/DHL";
import { BRING } from "../carriers/BRING";
import { FEDEX } from "../carriers/FEDEX";
import { DSV } from "../carriers/DSV";
import { Carrier } from "../types/carriers.type";
import { Shipment } from "../types/shipement.type";

const carrierCatalogue: Carrier[] = [DHL, BRING, FEDEX, DSV];
/**
 * 
 * @param carriers 
 * @param shipment 
 * @returns Filtered list of carriers that are eligible for this shipement
 */
function getEligibleCarriers(
  carriers: Carrier[],
  shipment: Shipment,
): Carrier[] {
  return carriers.filter((carrier) => carrier.eligible(shipment));
}

type ScoredCarrier = {
  score: number;
  reasoning: string[];
};

function scoreCarriers(
    /**
     * The output should have a list of params:Shipement cost,carrier,deliveryTime
     * Enviremntal impact and raisoning<ScoreCarrier>
     */
  offers: {
    name: string;
    cost: number;
    deliveryTime: number;
    envImpact: number;
  }[],
): Map<string, ScoredCarrier> {
  if (offers.length === 0) {
    throw new Error("Cannot score empty offers list");
  }
  /**Get the maximum value of each params so we can compare them later */
  const maxCost = Math.max(...offers.map((o) => o.cost));
  const maxDays = Math.max(...offers.map((o) => o.deliveryTime));
  const maxEnv = Math.max(...offers.map((o) => o.envImpact));

  const result = new Map<string, ScoredCarrier>();

/**To group all the params under the same unit we had to normalize it
 * 1- to reverse the sorting(most expeinsive is the lowest)
 */
  for (const offer of offers) {
    const costScore = 1 - offer.cost / maxCost;
    const timeScore = 1 - offer.deliveryTime / maxDays;
    const envScore = 1 - offer.envImpact / maxEnv;

/**0.5/0.3/0.2 is the value of priorty. I would guess that the most important thing
 * for the users is to have a fair price then the time then the enviremental impact
 */
    const score = costScore * 0.5 + timeScore * 0.3 + envScore * 0.2;

    const reasoning: string[] = [];

    /**The idea before was to look for the average in every carrier but it got too much 
     * and the results were kind of close in almost every field so that's why here we're 
     * using 0.6 to look for what's better than average-above average-
     */
    if (costScore > 0.6) reasoning.push("Good pricing");
    if (timeScore > 0.6) reasoning.push("Fast delivery");
    if (envScore > 0.6) reasoning.push("Low environmental impact");

    result.set(offer.name, {
      score: Math.round(score * 100),
      reasoning,
    });
  }

  return result;
}

export const offersRouter = Router();
offersRouter.post("/", (req, res) => {
  try {
    const parseResult = ShipmentSchema.safeParse(req.body);

    if (!parseResult.success) {
      return res.status(400).json({
        error: "Invalid data",
        details: parseResult.error.errors,
      });
    }

    const shipment = parseResult.data;

    const eligibleCarriers = getEligibleCarriers(carrierCatalogue, shipment);

    if (eligibleCarriers.length === 0) {
      return res.status(422).json({
        error: "No eligible carriers found",
      });
    }

    const offersBase = eligibleCarriers.map((carrier) => ({
      name: carrier.name,
      cost: carrier.costCalculator(shipment),
      deliveryTime: carrier.deliveryTime,
      envImpact: carrier.envImpact,
    }));

    const scored = scoreCarriers(offersBase);

    const offers = offersBase
      .map((offer) => {
        const scoring = scored.get(offer.name);

        if (!scoring) {
          throw new Error(`Missing score for carrier ${offer.name}`);
        }

        return {
          ...offer,
          score: scoring.score,
          reasoning: scoring.reasoning,
        };
      })
      /**Sort scores in decending way */
      .sort((a, b) => b.score - a.score);

    return res.json({ offers });
  } catch (error) {
    console.error("**Failed to calculate offers**", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
});
