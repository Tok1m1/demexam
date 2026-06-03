import React from 'react';
import { Link } from 'react-router-dom';
import Slider from '../components/Slider';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      <span className="audience-badge">Для работающих специалистов</span>
      <h1 className="page-title">Онлайн-курсы дополнительного образования</h1>
      <p className="page-subtitle">Запишитесь на программу за несколько минут</p>

      <div className="audience-block">
        Курсы для взрослых, которые совмещают работу и обучение — гибкий график и
        дистанционный формат.
      </div>

      <Slider />

      <p className="page-text">
        Получите новую квалификацию без отрыва от производства. Сертификат по итогам
        обучения.
      </p>

      {!user && (
        <Link to="/register" className="btn btn-primary btn-lg btn-mobile-full">
          Записаться на курс
        </Link>
      )}
      {user && !user.isAdmin && (
        <Link to="/applications/new" className="btn btn-primary btn-lg btn-mobile-full">
          Подать заявку
        </Link>
      )}
    </div>
  );
}
