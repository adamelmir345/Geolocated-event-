const db = require("../config/db");

exports.create = async (reservation) => {
  const sql = `INSERT INTO reservation (id_user, id_event, nombre_places, statut)
               VALUES (?, ?, ?, ?)`;
  const params = [
    reservation.id_user, reservation.id_event,
    reservation.nombre_places, reservation.statut || "confirmée"
  ];
  const [result] = await db.query(sql, params);
  return result;
};

exports.getByEventId = async (eventId) => {
  const sql = `SELECT r.*, u.nom as user_nom, u.email as user_email
               FROM reservation r
               JOIN utilisateur u ON r.id_user = u.id_user
               WHERE r.id_event = ?
               ORDER BY r.created_at DESC`;
  const [rows] = await db.query(sql, [eventId]);
  return rows;
};

exports.getByUserId = async (userId) => {
  const sql = `SELECT r.*, e.titre as event_titre, e.date_event, e.heure_event, e.lat, e.lng
               FROM reservation r
               JOIN event e ON r.id_event = e.id_event
               WHERE r.id_user = ?
               ORDER BY r.created_at DESC`;
  const [rows] = await db.query(sql, [userId]);
  return rows;
};

exports.getById = async (id) => {
  const sql = `SELECT r.*, u.nom as user_nom, u.email as user_email, 
                      e.titre as event_titre, e.date_event, e.heure_event
               FROM reservation r
               JOIN utilisateur u ON r.id_user = u.id_user
               JOIN event e ON r.id_event = e.id_event
               WHERE r.id_reservation = ?`;
  const [rows] = await db.query(sql, [id]);
  return rows;
};

exports.update = async (id, reservation) => {
  const sql = `UPDATE reservation 
               SET nombre_places = ?, statut = ?
               WHERE id_reservation = ? AND id_user = ?`;
  const params = [reservation.nombre_places, reservation.statut, id, reservation.id_user];
  const [result] = await db.query(sql, params);
  return result;
};

exports.delete = async (id, userId) => {
  const [result] = await db.query(
    "DELETE FROM reservation WHERE id_reservation = ? AND id_user = ?",
    [id, userId]
  );
  return result;
};

exports.countPlacesByEvent = async (eventId) => {
  const sql = `SELECT COALESCE(SUM(nombre_places), 0) as total_places
               FROM reservation
               WHERE id_event = ? AND statut = 'confirmée'`;
  const [rows] = await db.query(sql, [eventId]);
  return rows;
};

exports.checkExistingReservation = async (userId, eventId) => {
  const sql = `SELECT * FROM reservation WHERE id_user = ? AND id_event = ?`;
  const [rows] = await db.query(sql, [userId, eventId]);
  return rows;
};
