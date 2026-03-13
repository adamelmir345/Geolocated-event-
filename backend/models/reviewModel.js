const db = require("../config/db");

exports.create = async (review) => {
  const sql = `INSERT INTO review (commentaire, note, id_user, id_event)
               VALUES (?, ?, ?, ?)`;
  const params = [review.commentaire, review.note, review.id_user, review.id_event];
  const [result] = await db.query(sql, params);
  return result;
};

exports.getByEventId = async (eventId) => {
  const sql = `SELECT r.*, u.nom as user_nom, u.email as user_email
               FROM review r
               JOIN utilisateur u ON r.id_user = u.id_user
               WHERE r.id_event = ?
               ORDER BY r.created_at DESC`;
  const [rows] = await db.query(sql, [eventId]);
  return rows;
};

exports.getByUserId = async (userId) => {
  const sql = `SELECT r.*, e.titre as event_titre
               FROM review r
               JOIN event e ON r.id_event = e.id_event
               WHERE r.id_user = ?
               ORDER BY r.created_at DESC`;
  const [rows] = await db.query(sql, [userId]);
  return rows;
};

exports.getById = async (id) => {
  const sql = `SELECT r.*, u.nom as user_nom, u.email as user_email, e.titre as event_titre
               FROM review r
               JOIN utilisateur u ON r.id_user = u.id_user
               JOIN event e ON r.id_event = e.id_event
               WHERE r.id_review = ?`;
  const [rows] = await db.query(sql, [id]);
  return rows;
};

exports.update = async (id, review) => {
  const sql = `UPDATE review 
               SET commentaire = ?, note = ?
               WHERE id_review = ? AND id_user = ?`;
  const params = [review.commentaire, review.note, id, review.id_user];
  const [result] = await db.query(sql, params);
  return result;
};

exports.delete = async (id, userId) => {
  const [result] = await db.query(
    "DELETE FROM review WHERE id_review = ? AND id_user = ?",
    [id, userId]
  );
  return result;
};

exports.getAverageRating = async (eventId) => {
  const sql = `SELECT AVG(note) as moyenne, COUNT(*) as nombre_avis
               FROM review
               WHERE id_event = ?`;
  const [rows] = await db.query(sql, [eventId]);
  return rows;
};
