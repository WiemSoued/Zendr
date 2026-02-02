import { offersRouter } from "./routes/offers.routes";
import express from "express";

const app = express();

app.use(express.json());

app.use("/offers", offersRouter);

/////////////////// PORT CONFIGURATION ////////////////////////
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Using port ${port}...`));
