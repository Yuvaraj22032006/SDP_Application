import express from 'express' ;
import { registerCharacterDetails } from '../controller/characterController.js';

const characterRouter = express.Router();

// Post Method
characterRouter.post("/character-details", registerCharacterDetails);

export default characterRouter;