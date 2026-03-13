const express = require("express");
const router = express.Router();
const eventController = require("../controllers/eventController");
const auth = require("../middlewares/authMiddleware");
const validate = require("../middlewares/validate");

// Routes publiques
router.get("/", eventController.getEvents);

// Routes protégées (spécifiques AVANT les routes avec :id)
router.get("/my/events", auth, eventController.getMyEvents);
router.post("/", auth, validate.validateEvent, eventController.addEvent);

// Routes avec paramètres
router.get("/:id/share", eventController.getShareLinks);
router.get("/:id", eventController.getEventById);
router.put("/:id", auth, validate.validateEvent, eventController.updateEvent);
router.delete("/:id", auth, eventController.deleteEvent);

module.exports = router;