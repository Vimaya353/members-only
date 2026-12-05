const pool = require("./pool");

async function createUser({ firstName, lastName, email, password }) {
  const { rows } = await pool.query(
    `INSERT INTO users (first_name, last_name, email, password)
     VALUES ($1, $2, $3, $4)
     RETURNING id`,
    [firstName, lastName, email, password]
  );
  return rows[0];
}

async function getUserByEmail(email) {
  const { rows } = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
  return rows[0];
}

async function getUserById(id) {
  const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
  return rows[0];
}

async function makeMember(id) {
  await pool.query("UPDATE users SET is_member = true WHERE id = $1", [id]);
}

async function makeAdmin(id) {
  // Admins are also members, so they can see authors
  await pool.query(
    "UPDATE users SET is_admin = true, is_member = true WHERE id = $1",
    [id]
  );
}

async function createMessage({ title, text, userId }) {
  await pool.query(
    "INSERT INTO messages (title, text, user_id) VALUES ($1, $2, $3)",
    [title, text, userId]
  );
}

async function getAllMessages() {
  const { rows } = await pool.query(
    `SELECT m.id, m.title, m.text, m.created_at,
            u.first_name, u.last_name
     FROM messages m
     JOIN users u ON u.id = m.user_id
     ORDER BY m.created_at DESC`
  );
  return rows;
}

async function deleteMessage(id) {
  await pool.query("DELETE FROM messages WHERE id = $1", [id]);
}

module.exports = {
  createUser,
  getUserByEmail,
  getUserById,
  makeMember,
  makeAdmin,
  createMessage,
  getAllMessages,
  deleteMessage
};