const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");
const auth = require("../middlewares/authMiddleware");
const validate = require("../middlewares/validate");

// Routes protégées (spécifiques AVANT les routes avec :id)
router.get("/my", auth, reviewController.getMyReviews);

// Routes publiques
router.get("/event/:eventId", reviewController.getReviewsByEvent);
router.get("/event/:eventId/rating", reviewController.getEventRating);

// Routes avec paramètres
router.get("/:id", reviewController.getReviewById);
router.post("/", auth, validate.validateReview, reviewController.addReview);
router.put("/:id", auth, validate.validateReview, reviewController.updateReview);
router.delete("/:id", auth, reviewController.deleteReview);

module.exports = router;