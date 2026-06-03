const pool = require('../config/db');

class Review {
  static async create({ applicationId, userId, text }) {
    const { rows } = await pool.query(
      `INSERT INTO reviews (application_id, user_id, text)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [applicationId, userId, text]
    );
    return rows[0];
  }

  static async findByApplication(applicationId) {
    const { rows } = await pool.query(
      'SELECT * FROM reviews WHERE application_id = $1',
      [applicationId]
    );
    return rows[0] || null;
  }
}

module.exports = Review;
