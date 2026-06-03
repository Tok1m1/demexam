const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { signToken, cookieOptions } = require('../config/jwt');
const { validateRegistration } = require('../utils/validators');

const router = express.Router();

function setAuthCookie(res, payload) {
  const token = signToken(payload);
  res.cookie('token', token, cookieOptions);
}

router.get('/me', (req, res) => {
  const token = req.cookies.token;
  if (!token) {
    return res.json({ user: null });
  }
  try {
    const { verifyToken } = require('../config/jwt');
    const user = verifyToken(token);
    res.json({ user });
  } catch {
    res.json({ user: null });
  }
});

router.post('/register', async (req, res) => {
  try {
    const errors = validateRegistration(req.body);
    if (errors.length) {
      return res.status(400).json({ errors });
    }

    const { login, password, full_name, phone, email } = req.body;
    if (await User.findByLogin(login)) {
      return res.status(400).json({ errors: ['Логин уже занят'] });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      login,
      passwordHash,
      fullName: full_name,
      phone,
      email,
    });

    setAuthCookie(res, {
      userId: user.id,
      login: user.login,
      isAdmin: false,
    });

    res.status(201).json({
      user: { id: user.id, login: user.login, full_name: user.full_name },
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ errors: ['Ошибка регистрации'] });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { login, password } = req.body;

    if (login === 'Admin' && password === 'KorokNET') {
      setAuthCookie(res, { userId: 0, login: 'Admin', isAdmin: true });
      return res.json({ user: { id: 0, login: 'Admin', isAdmin: true } });
    }

    const user = await User.findByLogin(login);
    if (!user) {
      return res.status(401).json({ errors: ['Неверный логин или пароль'] });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).json({ errors: ['Неверный логин или пароль'] });
    }

    setAuthCookie(res, {
      userId: user.id,
      login: user.login,
      isAdmin: false,
    });

    res.json({
      user: { id: user.id, login: user.login, isAdmin: false },
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ errors: ['Ошибка входа'] });
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie('token', { httpOnly: true, sameSite: 'lax' });
  res.json({ ok: true });
});

module.exports = router;
