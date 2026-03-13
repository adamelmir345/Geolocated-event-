const Review = require("../models/reviewModel");

// POST /api/reviews
exports.addReview = async (req, res, next) => {
  try {
    const review = req.body;
    review.id_user = req.user.id_user;
    const result = await Review.create(review);

    res.status(201).json({ success: true, message: "Avis ajouté avec succès", reviewId: result.insertId });
  } catch (err) {
    next(err);
  }
};

// GET /api/reviews/event/:eventId
exports.getReviewsByEvent = async (req, res, next) => {
  try {
    const results = await Review.getByEventId(req.params.eventId);
    res.json({ success: true, count: results.length, reviews: results });
  } catch (err) {
    next(err);
  }
};

// GET /api/reviews/my
exports.getMyReviews = async (req, res, next) => {
  try {
    const results = await Review.getByUserId(req.user.id_user);
    res.json({ success: true, count: results.length, reviews: results });
  } catch (err) {
    next(err);
  }
};

// GET /api/reviews/:id
exports.getReviewById = async (req, res, next) => {
  try {
    const results = await Review.getById(req.params.id);

    if (results.length === 0) {
      return res.status(404).json({ success: false, message: "Avis non trouvé" });
    }

    res.json({ success: true, review: results[0] });
  } catch (err) {
    next(err);
  }
};

// PUT /api/reviews/:id
exports.updateReview = async (req, res, next) => {
  try {
    const review = req.body;
    review.id_user = req.user.id_user;
    const result = await Review.update(req.params.id, review);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Avis non trouvé ou vous n'êtes pas autorisé à le modifier" });
    }

    res.json({ success: true, message: "Avis modifié avec succès" });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/reviews/:id
exports.deleteReview = async (req, res, next) => {
  try {
    const result = await Review.delete(req.params.id, req.user.id_user);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Avis non trouvé ou vous n'êtes pas autorisé à le supprimer" });
    }

    res.json({ success: true, message: "Avis supprimé avec succès" });
  } catch (err) {
    next(err);
  }
};

// GET /api/reviews/event/:eventId/rating
exports.getEventRating = async (req, res, next) => {
  try {
    const results = await Review.getAverageRating(req.params.eventId);
    res.json({
      success: true,
      moyenne: results[0].moyenne ? parseFloat(results[0].moyenne).toFixed(1) : 0,
      nombre_avis: results[0].nombre_avis
    });
  } catch (err) {
    next(err);
  }
};
