const mysql = require("mysql2");

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const db = pool.promise();

// Test de connexion
(async () => {
  try {
    const connection = await db.getConnection();
    console.log("✅ Connecté à la base de données MySQL");
    connection.release();
  } catch (err) {
    console.error("❌ Erreur de connexion:", err.message);
  }
})();

module.exports = db;