const { verifyToken } = require('../config/jwt');

function authRequired(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ error: 'Требуется авторизация' });
  }
  try {
    req.user = verifyToken(token);
    next();
  } catch {
    return res.status(401).json({ error: 'Сессия истекла' });
  }
}

function adminRequired(req, res, next) {
  authRequired(req, res, () => {
    if (!req.user.isAdmin) {
      return res.status(403).json({ error: 'Доступ только для администратора' });
    }
    next();
  });
}

module.exports = { authRequired, adminRequired };
