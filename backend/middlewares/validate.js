// POST /api/users/register
exports.validateRegister = (req, res, next) => {
  const { nom, email, password } = req.body;

  if (!nom || !email || !password) {
    return res.status(400).json({ success: false, message: "Tous les champs sont requis" });
  }

  if (password.length < 6) {
    return res.status(400).json({ success: false, message: "Le mot de passe doit contenir au moins 6 caractères" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: "Email invalide" });
  }

  next();
};

// POST /api/users/login
exports.validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email et mot de passe requis" });
  }

  next();
};

// POST/PUT /api/events
exports.validateEvent = (req, res, next) => {
  const { titre, description, date_event, lat, lng, categorie } = req.body;

  if (!titre || !description || !date_event || !lat || !lng || !categorie) {
    return res.status(400).json({ success: false, message: "Tous les champs sont requis" });
  }

  next();
};

// POST/PUT /api/reviews
exports.validateReview = (req, res, next) => {
  const { commentaire, note, id_event } = req.body;

  if (!commentaire || note === undefined || !id_event) {
    return res.status(400).json({ success: false, message: "Commentaire, note et ID de l'événement sont requis" });
  }

  const noteNum = parseFloat(note);
  if (isNaN(noteNum) || noteNum < 1 || noteNum > 5) {
    return res.status(400).json({ success: false, message: "La note doit être un nombre entre 1 et 5" });
  }

  if (commentaire.trim().length < 3) {
    return res.status(400).json({ success: false, message: "Le commentaire doit contenir au moins 3 caractères" });
  }

  next();
};

// POST/PUT /api/reservations
exports.validateReservation = (req, res, next) => {
  const { id_event, nombre_places, statut } = req.body;

  if (!id_event || !nombre_places) {
    return res.status(400).json({ success: false, message: "ID de l'événement et nombre de places sont requis" });
  }

  const placesNum = parseFloat(nombre_places);
  if (isNaN(placesNum) || placesNum < 1 || placesNum > 100) {
    return res.status(400).json({ success: false, message: "Le nombre de places doit être un nombre entre 1 et 100" });
  }

  if (statut && !["confirmée", "annulée", "en attente"].includes(statut)) {
    return res.status(400).json({ success: false, message: "Le statut doit être : confirmée, annulée ou en attente" });
  }

  next();
};