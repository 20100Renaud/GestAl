import { Router } from "express";

import {
  getPaiements,
  getPaiement,
  createPaiement,
  updatePaiement,
  deletePaiement,
  declarerPaiementsGroupe,
} from "../controllers/paiements.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { requireClient } from "../middleware/client.middleware.js";

const router = Router();

router.use(authenticate, requireClient);

router.get("/", getPaiements);
router.get("/:id", getPaiement);
router.post("/", createPaiement);
router.patch("/declaration-groupee", declarerPaiementsGroupe);
router.patch("/:id", updatePaiement);
router.delete("/:id", deletePaiement);

export default router;
