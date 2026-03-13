module.exports = (err, req, res, next) => {
  console.error("Erreur:", err);

  if (err.name === "ValidationError") {
    return res.status(400).json({ success: false, message: "Données invalides", errors: err.message });
  }

  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({ success: false, message: "Token invalide" });
  }

  if (err.code === "ER_DUP_ENTRY") {
    return res.status(409).json({ success: false, message: "Cette ressource existe déjà" });
  }

  res.status(err.status || 500).json({ success: false, message: err.message || "Erreur serveur" });
};