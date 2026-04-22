import ProductDetails from "../models/productDetails.js";

export const registerProductDetails = (req, res) => {
    try {
        const { product_name, price, description, category } = req.body;
        if (!product_name || !price || !description || !category) {
            return res.status(400).json({ message: "Please provide product name, price, description and category" });
        }
        // Here you would typically save the product details to the database
        const response = ProductDetails.create({ product_name, price, description, category });
        res.status(201).json({ message: "Product details saved successfully", productDetails: response });
    } catch (error) {
        res.status(500).json({ message: "Error saving product details" });
    }

}