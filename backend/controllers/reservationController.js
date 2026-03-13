const Reservation = require("../models/reservationModel");

// POST /api/reservations
exports.createReservation = async (req, res, next) => {
  try {
    const reservation = req.body;
    reservation.id_user = req.user.id_user;

    // Vérifier si déjà réservé
    const existing = await Reservation.checkExistingReservation(reservation.id_user, reservation.id_event);
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: "Vous avez déjà réservé pour cet événement" });
    }

    const result = await Reservation.create(reservation);
    res.status(201).json({ success: true, message: "Réservation créée avec succès", reservationId: result.insertId });
  } catch (err) {
    next(err);
  }
};

// GET /api/reservations/event/:eventId
exports.getReservationsByEvent = async (req, res, next) => {
  try {
    const results = await Reservation.getByEventId(req.params.eventId);
    res.json({ success: true, count: results.length, reservations: results });
  } catch (err) {
    next(err);
  }
};

// GET /api/reservations/my
exports.getMyReservations = async (req, res, next) => {
  try {
    const results = await Reservation.getByUserId(req.user.id_user);
    res.json({ success: true, count: results.length, reservations: results });
  } catch (err) {
    next(err);
  }
};

// GET /api/reservations/:id
exports.getReservationById = async (req, res, next) => {
  try {
    const results = await Reservation.getById(req.params.id);

    if (results.length === 0) {
      return res.status(404).json({ success: false, message: "Réservation non trouvée" });
    }

    res.json({ success: true, reservation: results[0] });
  } catch (err) {
    next(err);
  }
};

// PUT /api/reservations/:id
exports.updateReservation = async (req, res, next) => {
  try {
    const reservation = req.body;
    reservation.id_user = req.user.id_user;
    const result = await Reservation.update(req.params.id, reservation);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Réservation non trouvée ou vous n'êtes pas autorisé à la modifier" });
    }

    res.json({ success: true, message: "Réservation modifiée avec succès" });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/reservations/:id
exports.deleteReservation = async (req, res, next) => {
  try {
    const result = await Reservation.delete(req.params.id, req.user.id_user);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Réservation non trouvée ou vous n'êtes pas autorisé à la supprimer" });
    }

    res.json({ success: true, message: "Réservation annulée avec succès" });
  } catch (err) {
    next(err);
  }
};

// GET /api/reservations/event/:eventId/places
exports.getPlacesCount = async (req, res, next) => {
  try {
    const results = await Reservation.countPlacesByEvent(req.params.eventId);
    res.json({ success: true, total_places: results[0].total_places });
  } catch (err) {
    next(err);
  }
};
