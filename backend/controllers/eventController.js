const Event = require("../models/eventModel");

// POST /api/events
exports.addEvent = async (req, res, next) => {
  try {
    const event = req.body;
    event.id_user = req.user.id_user;
    const result = await Event.create(event);

    res.status(201).json({ success: true, message: "Événement ajouté avec succès", eventId: result.insertId });
  } catch (err) {
    next(err);
  }
};

// GET /api/events
exports.getEvents = async (req, res, next) => {
  try {
    const results = await Event.getAll();
    res.json({ success: true, count: results.length, events: results });
  } catch (err) {
    next(err);
  }
};

// GET /api/events/:id
exports.getEventById = async (req, res, next) => {
  try {
    const results = await Event.getById(req.params.id);

    if (results.length === 0) {
      return res.status(404).json({ success: false, message: "Événement non trouvé" });
    }

    res.json({ success: true, event: results[0] });
  } catch (err) {
    next(err);
  }
};

// GET /api/events/my/events
exports.getMyEvents = async (req, res, next) => {
  try {
    const results = await Event.getByUserId(req.user.id_user);
    res.json({ success: true, count: results.length, events: results });
  } catch (err) {
    next(err);
  }
};

// PUT /api/events/:id
exports.updateEvent = async (req, res, next) => {
  try {
    const event = req.body;
    event.id_user = req.user.id_user;
    const result = await Event.update(req.params.id, event);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Événement non trouvé ou vous n'êtes pas autorisé à le modifier" });
    }

    res.json({ success: true, message: "Événement modifié avec succès" });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/events/:id
exports.deleteEvent = async (req, res, next) => {
  try {
    const result = await Event.delete(req.params.id, req.user.id_user);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Événement non trouvé ou vous n'êtes pas autorisé à le supprimer" });
    }

    res.json({ success: true, message: "Événement supprimé avec succès" });
  } catch (err) {
    next(err);
  }
};

// GET /api/events/:id/share
exports.getShareLinks = async (req, res, next) => {
  try {
    const { id } = req.params;
    const results = await Event.getById(id);

    if (results.length === 0) {
      return res.status(404).json({ success: false, message: "Événement non trouvé" });
    }

    const event = results[0];
    const baseUrl = process.env.FRONTEND_URL || "http://localhost:3001";
    const eventUrl = `${baseUrl}/events/${id}`;
    const shareText = encodeURIComponent(`${event.titre} - ${event.description || ""}`);

    const shareLinks = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(eventUrl)}`,
      twitter: `https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(eventUrl)}`,
      whatsapp: `https://wa.me/?text=${shareText}%20${encodeURIComponent(eventUrl)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(eventUrl)}`,
      email: `mailto:?subject=${encodeURIComponent(event.titre)}&body=${shareText}%20${encodeURIComponent(eventUrl)}`,
      direct: eventUrl
    };

    res.json({
      success: true,
      event: { id: event.id_event, titre: event.titre, description: event.description },
      shareLinks
    });
  } catch (err) {
    next(err);
  }
};
