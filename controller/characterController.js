import characterModel from "../models/characterModel.js";

export const registerCharacterDetails = (req, res) => {
    try {
        const { game_name, character_name, character_class, level } = req.body;
        if (!game_name || !character_name || !character_class || !level) {
            return res.status(400).json({ message: "Please provide all required fields" });
        }
        // Here you would typically save the character details to the database
        const response = characterModel.create({ game_name, character_name, character_class, level });
        res.status(201).json({ message: "Character details saved successfully", characterDetails: response });
    }
    catch (error) {
        res.status(500).json({ message: "Error saving character details" });
    }
}
