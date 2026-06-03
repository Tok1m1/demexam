const LOGIN_RE = /^[a-zA-Z0-9]{6,}$/;
const PHONE_RE = /^8\(\d{3}\)\d{3}-\d{2}-\d{2}$/;
const DATE_RE = /^\d{2}\.\d{2}\.\d{4}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const COURSES = [
  'Основы алгоритмизации и программирования',
  'Основы веб-дизайна',
  'Основы проектирования баз данных',
];

function validateRegistration(body) {
  const errors = [];
  const { login, password, full_name, phone, email } = body;

  if (!login || !LOGIN_RE.test(login)) {
    errors.push('Логин: латиница и цифры, не менее 6 символов');
  }
  if (!password || password.length < 8) {
    errors.push('Пароль: минимум 8 символов');
  }
  if (!full_name || !/^[а-яА-ЯёЁ\s]+$/.test(full_name)) {
    errors.push('ФИО: кириллица и пробелы');
  }
  if (!phone || !PHONE_RE.test(phone)) {
    errors.push('Телефон: формат 8(XXX)XXX-XX-XX');
  }
  if (!email || !EMAIL_RE.test(email)) {
    errors.push('Некорректный email');
  }

  return errors;
}

function validateApplication(body) {
  const errors = [];
  const { course_name, start_date, payment_method } = body;

  if (!course_name || !COURSES.includes(course_name)) {
    errors.push('Выберите курс из списка');
  }
  if (!start_date || !DATE_RE.test(start_date)) {
    errors.push('Дата: формат ДД.ММ.ГГГГ');
  }
  if (!payment_method || !['Наличными', 'Переводом по номеру телефона'].includes(payment_method)) {
    errors.push('Выберите способ оплаты');
  }

  return errors;
}

module.exports = {
  validateRegistration,
  validateApplication,
  COURSES,
};
