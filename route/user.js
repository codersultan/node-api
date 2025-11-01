
import express from "express";
import { userData } from "../controllers/userController.js";

// init router
const router = express.Router();

// create routes
router.get("/", userData);


// export default router
export default router;