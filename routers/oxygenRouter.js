import express from "express" ;
import { registerOxygenDetails } from "../controller/oxygenController.js";

const oxygenRouter = express.Router();

// Post Method
oxygenRouter.post("/oxygen-details", registerOxygenDetails);

export default oxygenRouter;