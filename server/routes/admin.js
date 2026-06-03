const express = require('express');
const Application = require('../models/Application');
const { adminRequired } = require('../middleware/auth');

const router = express.Router();

const STATUSES = ['Новая', 'Идет обучение', 'Обучение завершено'];

router.get('/applications', adminRequired, async (req, res) => {
  try {
    const status = req.query.status || 'all';
    const page = Math.max(1, Number(req.query.page) || 1);
    const data = await Application.findAllAdmin({ status, page });
    res.json({ ...data, statuses: STATUSES });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Ошибка загрузки заявок' });
  }
});

router.patch('/applications/:id/status', adminRequired, async (req, res) => {
  try {
    const { status } = req.body;
    if (!STATUSES.includes(status)) {
      return res.status(400).json({ errors: ['Некорректный статус'] });
    }

    const updated = await Application.updateStatus(req.params.id, status);
    if (!updated) {
      return res.status(404).json({ errors: ['Заявка не найдена'] });
    }

    res.json({ application: updated, message: 'Статус обновлён' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ errors: ['Ошибка обновления'] });
  }
});

module.exports = router;
