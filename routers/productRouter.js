import express from "express" ;
import { registerProductDetails } from "../controller/productcontroller.js";

const productRouter = express.Router();

// Post Method
productRouter.post("/product-details", registerProductDetails);

export default productRouter;