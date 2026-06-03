const pool = require('../config/db');

const PAGE_SIZE = 5;

class Application {
  static async create({ userId, courseName, startDate, paymentMethod }) {
    const { rows } = await pool.query(
      `INSERT INTO applications (user_id, course_name, start_date, payment_method, status)
       VALUES ($1, $2, $3, $4, 'Новая')
       RETURNING *`,
      [userId, courseName, startDate, paymentMethod]
    );
    return rows[0];
  }

  static async findByUser(userId) {
    const { rows } = await pool.query(
      `SELECT a.*,
        (SELECT r.text FROM reviews r WHERE r.application_id = a.id LIMIT 1) AS review_text
       FROM applications a
       WHERE a.user_id = $1
       ORDER BY a.id DESC`,
      [userId]
    );
    return rows;
  }

  static async findAllAdmin({ status, page = 1 }) {
    const offset = (page - 1) * PAGE_SIZE;
    const params = [];
    let where = '';

    if (status && status !== 'all') {
      params.push(status);
      where = `WHERE a.status = $${params.length}`;
    }

    const countQuery = `SELECT COUNT(*)::int AS total FROM applications a ${where}`;
    const countRes = await pool.query(countQuery, params);
    const total = countRes.rows[0].total;

    params.push(PAGE_SIZE, offset);
    const listQuery = `
      SELECT a.*, u.login AS user_login
      FROM applications a
      JOIN users u ON u.id = a.user_id
      ${where}
      ORDER BY a.id DESC
      LIMIT $${params.length - 1} OFFSET $${params.length}
    `;
    const { rows } = await pool.query(listQuery, params);

    return { items: rows, total, page, pageSize: PAGE_SIZE, totalPages: Math.ceil(total / PAGE_SIZE) || 1 };
  }

  static async updateStatus(id, status) {
    const { rows } = await pool.query(
      'UPDATE applications SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    return rows[0] || null;
  }

  static async findById(id) {
    const { rows } = await pool.query('SELECT * FROM applications WHERE id = $1', [id]);
    return rows[0] || null;
  }
}

module.exports = Application;
