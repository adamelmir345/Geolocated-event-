const db = require("../config/db");

exports.create = async (event) => {
  const sql = `INSERT INTO event (titre, description, date_event, heure_event, lat, lng, categorie, id_user)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
  const params = [
    event.titre, event.description, event.date_event, event.heure_event,
    event.lat, event.lng, event.categorie, event.id_user
  ];
  const [result] = await db.query(sql, params);
  return result;
};

exports.getAll = async () => {
  const [rows] = await db.query("SELECT * FROM event ORDER BY date_event DESC");
  return rows;
};

exports.getById = async (id) => {
  const [rows] = await db.query("SELECT * FROM event WHERE id_event = ?", [id]);
  return rows;
};

exports.getByUserId = async (userId) => {
  const [rows] = await db.query(
    "SELECT * FROM event WHERE id_user = ? ORDER BY date_event DESC",
    [userId]
  );
  return rows;
};

exports.update = async (id, event) => {
  const sql = `UPDATE event 
               SET titre = ?, description = ?, date_event = ?, heure_event = ?, 
                   lat = ?, lng = ?, categorie = ?
               WHERE id_event = ? AND id_user = ?`;
  const params = [
    event.titre, event.description, event.date_event, event.heure_event,
    event.lat, event.lng, event.categorie, id, event.id_user
  ];
  const [result] = await db.query(sql, params);
  return result;
};

exports.delete = async (id, userId) => {
  const [result] = await db.query(
    "DELETE FROM event WHERE id_event = ? AND id_user = ?",
    [id, userId]
  );
  return result;
};
