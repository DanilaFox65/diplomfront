// Header.tsx — компонент шапки сайта
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Header: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <header>
            <div className="container">
                <nav className="flex justify-between items-center">
                    {/* Логотип */}
                    <div className="logo flex items-center gap-2">
                        <img
                            src="https://via.placeholder.com/40x40"
                            alt=""
                        />
                        <span>Мой бухучет</span>
                    </div>

                    {/* Навигация */}
                    <div className="nav-links flex gap-4">
                        {location.pathname === "/" && (
                            <Link to="/courses" className="cta-button">
                                Курсы
                            </Link>
                        )}

                        {location.pathname === "/courses" && (
                            <button
                                onClick={() => navigate(-1)}
                                className="secondary-button"
                            >
                                ← Назад
                            </button>
                        )}

                        {/* Остальные ссылки (общие для всех страниц) */}
                        <Link to="#" className="nav-link">Игры</Link>
                        <Link to="#" className="nav-link">О проекте</Link>
                        <Link to="#" className="nav-link">Отзывы</Link>
                        <Link to="#" className="cta-button">Войти</Link>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
