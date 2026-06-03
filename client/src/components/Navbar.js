import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-3">
      <div className="container container-app">
        <Link className="navbar-brand fw-semibold" to="/">
          Корочки.есть
        </Link>
        <div className="navbar-nav ms-auto flex-row gap-2 align-items-center">
          {user ? (
            <>
              <span className="navbar-text text-white small">{user.login}</span>
              {!user.isAdmin && (
                <>
                  <NavLink className="nav-link text-white" to="/applications">
                    Мои заявки
                  </NavLink>
                  <NavLink className="nav-link text-white" to="/applications/new">
                    Новая заявка
                  </NavLink>
                </>
              )}
              {user.isAdmin && (
                <NavLink className="nav-link text-white" to="/admin">
                  Админ
                </NavLink>
              )}
              <button
                type="button"
                className="btn btn-outline-light btn-sm"
                onClick={() => logout()}
              >
                Выйти
              </button>
            </>
          ) : (
            <>
              <NavLink className="nav-link text-white" to="/login">
                Вход
              </NavLink>
              <NavLink className="nav-link text-white" to="/register">
                Регистрация
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
