const express = require('express');
const Application = require('../models/Application');
const Review = require('../models/Review');
const { authRequired } = require('../middleware/auth');
const { validateApplication } = require('../utils/validators');

const router = express.Router();

router.get('/', authRequired, async (req, res) => {
  try {
    const apps = await Application.findByUser(req.user.userId);
    res.json({ applications: apps });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Ошибка загрузки заявок' });
  }
});

router.post('/', authRequired, async (req, res) => {
  try {
    const errors = validateApplication(req.body);
    if (errors.length) {
      return res.status(400).json({ errors });
    }

    const { course_name, start_date, payment_method } = req.body;
    const app = await Application.create({
      userId: req.user.userId,
      courseName: course_name,
      startDate: start_date,
      paymentMethod: payment_method,
    });

    res.status(201).json({ application: app });
  } catch (e) {
    console.error(e);
    res.status(500).json({ errors: ['Ошибка создания заявки'] });
  }
});

router.post('/:id/review', authRequired, async (req, res) => {
  try {
    const appId = Number(req.params.id);
    const { text } = req.body;

    if (!text || text.trim().length < 3) {
      return res.status(400).json({ errors: ['Введите текст отзыва'] });
    }

    const app = await Application.findById(appId);
    if (!app || app.user_id !== req.user.userId) {
      return res.status(404).json({ errors: ['Заявка не найдена'] });
    }

    if (app.status !== 'Обучение завершено') {
      return res.status(400).json({
        errors: ['Отзыв доступен только после завершения обучения'],
      });
    }

    const existing = await Review.findByApplication(appId);
    if (existing) {
      return res.status(400).json({ errors: ['Отзыв уже оставлен'] });
    }

    const review = await Review.create({
      applicationId: appId,
      userId: req.user.userId,
      text: text.trim(),
    });

    res.status(201).json({ review });
  } catch (e) {
    console.error(e);
    res.status(500).json({ errors: ['Ошибка сохранения отзыва'] });
  }
});

module.exports = router;
