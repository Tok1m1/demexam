const pool = require('../config/db');

class User {
  static async findByLogin(login) {
    const { rows } = await pool.query('SELECT * FROM users WHERE login = $1', [login]);
    return rows[0] || null;
  }

  static async findById(id) {
    const { rows } = await pool.query(
      'SELECT id, login, full_name, phone, email FROM users WHERE id = $1',
      [id]
    );
    return rows[0] || null;
  }

  static async create({ login, passwordHash, fullName, phone, email }) {
    const { rows } = await pool.query(
      `INSERT INTO users (login, password, full_name, phone, email)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, login, full_name, phone, email`,
      [login, passwordHash, fullName, phone, email]
    );
    return rows[0];
  }
}

module.exports = User;
