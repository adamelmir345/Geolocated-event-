const db = require("../config/db");

exports.create = async (nom, email, password) => {
  const [result] = await db.query(
    "INSERT INTO utilisateur (nom, email, password) VALUES (?, ?, ?)",
    [nom, email, password]
  );
  return result;
};

exports.findByEmail = async (email) => {
  const [rows] = await db.query(
    "SELECT * FROM utilisateur WHERE email = ?",
    [email]
  );
  return rows;
};

exports.findById = async (id) => {
  const [rows] = await db.query(
    "SELECT id_user, nom, email FROM utilisateur WHERE id_user = ?",
    [id]
  );
  return rows;
};
