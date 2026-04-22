import oxygenModel from "../models/oxygenModel.js";

export const registerOxygenDetails = (req, res) => {
    try {
        const { city_name, hospital_name, oxygen_content, contact_number } = req.body;
        if (!city_name || !hospital_name || !oxygen_content || !contact_number) {
            return res.status(400).json({ message: "Please provide all required fields" });
        }
        // Here you would typically save the oxygen details to the database
        const response = oxygenModel.create({ city_name, hospital_name, oxygen_content, contact_number });
        res.status(201).json({ message: "Oxygen details saved successfully", oxygenDetails: response });
    } catch (error) {
        res.status(500).json({ message: "Error saving oxygen details" });
    }
}