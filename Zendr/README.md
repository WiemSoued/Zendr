Name:WIEM SOUED

How I Structured the Carrier Catalog for Extensibility

-->The carrier catalog is implemented as an array of carrier objects that all follow the same interface.
This structure makes it easy to add new carriers in the future by simply implementing the same interface and adding the carrier to the catalog, without changing any core business logic.
-->OR create an object with all the carrier details and have a generic eligibility function that implements the different carriers acceptance criteria

Scoring Algorithm and Rationale

-->The scoring algorithm prioritizes cost as the most important factor, giving it a weight of 50%.
The remaining 50% is split between delivery time and environmental impact, but not equally, to reflect realistic trade-offs-in my opinion-

To make the different units (cost, days, environmental impact) comparable, each value is normalized relative to the maximum value among eligible carriers. This allows all factors to be combined into a single score in a fair and consistent way.

Key Trade-offs Made Given Time Constraints

-->Limited unit test coverage, focusing only on one carrier with minimal details
-->Some functions could have've been more generic and not copy/pasted in every carrier for example
-->Add detailed messages to the validation error

What I Would Add or Improve With More Time

-->Add more unit tests
-->Maybe the scoring function could be more enhanced
-->Update the scoring logic(50%30%20%)The user can prioritize their goal

AI Usage(ChatGPT):

-->I have this function and I would like to have some unit test for it
-->Enhance this function scoreCarriers
-->How to take into consideration the different units in cost, delivery time and environmental impact in the score calculations
-->Help with this function:weightCalculator(shipment: Shipment): number {
  return shipment.packages.reduce(
    (sum, pkg) => sum + pkg.weight * pkg.quantity,
    0,
  );
}

MongoDB Schema: 

const shipementSchema = new mongoose.Schema({
  originAddress: {
    type: String,
    required: true,
    length: 2
  },
    destinationAddress: {
    type: String,
    required: true,
    length: 2
  },
    packages: {
    type: [packageSchema],
    required: true,
    length: 8
  }})


const PackageSchema = new mongoose.Schema(
  {
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    weight: {
      type: Number,
      required: true,
      min: 0
    },
    dimensions: {
      width: {
        type: Number,
        required: true,
        min: 0
      },
      height: {
        type: Number,
        required: true,
        min: 0
      },
      length: {
        type: Number,
        required: true,
        min: 0
      }
    }
  })


const CarrierSchema = new mongoose.Schema(
  {
    name: {
      type: string,
      required: true
    },
    deliveryTime: {
      type: Number,
      required: true
    },
      envImpact: {
        type: Number,
        required: true
      }
  })

  db.shipments.createIndex({
  originAddress: 1,
  destinationAddress: 1
});

db.packages.createIndex({
  quantity: 1,
  weight: 1
});

db.carriers.createIndex({
  name: 1,
  deliveryTime: 1,
  envImpact:1
});