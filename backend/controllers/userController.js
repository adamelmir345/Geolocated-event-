const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

// GET /api/users/me
exports.getProfile = async (req, res, next) => {
  try {
    const userId = req.user.id_user;
    const results = await User.findById(userId);

    if (results.length === 0) {
      return res.status(404).json({ success: false, message: "Utilisateur non trouvé" });
    }

    res.json({ success: true, user: results[0] });
  } catch (err) {
    next(err);
  }
};

// POST /api/users/register
exports.register = async (req, res, next) => {
  try {
    const { nom, email, password } = req.body;
    const hash = await bcrypt.hash(password, 10);
    const result = await User.create(nom, email, hash);

    res.status(201).json({
      success: true,
      message: "Utilisateur créé avec succès",
      userId: result.insertId
    });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "Cet email est déjà utilisé" });
    }
    next(err);
  }
};

// POST /api/users/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const results = await User.findByEmail(email);

    if (results.length === 0) {
      return res.status(401).json({ success: false, message: "Email ou mot de passe incorrect" });
    }

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Email ou mot de passe incorrect" });
    }

    const { password: _, ...userWithoutPassword } = user;

    const token = jwt.sign(
      { id_user: user.id_user },
      process.env.JWT_SECRET,
      { expiresIn: "1d", issuer: "react-app-backend", audience: String(user.id_user) }
    );

    const isProduction = process.env.NODE_ENV === "production";

    res.cookie("token", token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "strict" : "lax",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/",
    });

    res.json({ success: true, message: "Connexion réussie", token, user: userWithoutPassword });
  } catch (err) {
    next(err);
  }
};

// POST /api/users/logout
exports.logout = (req, res) => {
  const isProduction = process.env.NODE_ENV === "production";

  res.clearCookie("token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "strict" : "lax",
    path: "/",
  });

  res.json({ success: true, message: "Déconnexion réussie" });
};