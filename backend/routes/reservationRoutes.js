const express = require("express");
const router = express.Router();
const reservationController = require("../controllers/reservationController");
const auth = require("../middlewares/authMiddleware");
const validate = require("../middlewares/validate");

// Routes protégées (spécifiques AVANT les routes avec :id)
router.get("/my", auth, reservationController.getMyReservations);

// Routes publiques
router.get("/event/:eventId", reservationController.getReservationsByEvent);
router.get("/event/:eventId/places", reservationController.getPlacesCount);

// Routes avec paramètres
router.get("/:id", reservationController.getReservationById);
router.post("/", auth, validate.validateReservation, reservationController.createReservation);
router.put("/:id", auth, validate.validateReservation, reservationController.updateReservation);
router.delete("/:id", auth, reservationController.deleteReservation);

module.exports = router;