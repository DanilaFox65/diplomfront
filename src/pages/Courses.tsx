
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Courses: React.FC = () => {
    return (
        <>
            <Header />

            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <h1>Выберите подходящий курс</h1>
                    <p>
                        Мы разработали программы для всех уровней подготовки — от новичков
                        до опытных бухгалтеров
                    </p>
                </div>
            </section>

            {/* Courses Section */}
            <section className="courses">
                <div className="container">
                    <h2 className="section-title">Наши курсы</h2>
                    <div className="courses-grid">
                        {/* Курс для начинающих */}
                        <div className="course-card">
                            <div className="course-icon">🌱</div>
                            <span className="course-level">Начальный уровень</span>
                            <h3>Для начинающих</h3>
                            <p>
                                Идеальный старт для тех, кто только знакомится с бухгалтерским
                                учетом
                            </p>
                            <ul className="course-features">
                                <li>Что-то</li>
                                <li>Что-то</li>
                                <li>Что-то</li>
                                <li>Что-то</li>
                                <li>Что-то</li>
                            </ul>
                            <div className="course-price">1000 ₽</div>
                            <a href="#" className="cta-button">
                                Выбрать курс
                            </a>
                        </div>

                        {/* Курс для специалистов */}
                        <div className="course-card">
                            <div className="course-icon">🚀</div>
                            <span className="course-level">Средний уровень</span>
                            <h3>Для специалистов</h3>
                            <p>Углубленное изучение для тех, кто уже знаком с основами</p>
                            <ul className="course-features">
                                <li>Что-то</li>
                                <li>Что-то</li>
                                <li>Что-то</li>
                                <li>Что-то</li>
                                <li>Что-то</li>
                            </ul>
                            <div className="course-price">1000 ₽</div>
                            <a href="#" className="cta-button">
                                Выбрать курс
                            </a>
                        </div>

                        {/* Курс для повышения квалификации */}
                        <div className="course-card">
                            <div className="course-icon">📈</div>
                            <span className="course-level">Продвинутый уровень</span>
                            <h3>Для повышения квалификации</h3>
                            <p>
                                Совершенствование навыков для практикующих бухгалтеров
                            </p>
                            <ul className="course-features">
                                <li>Что-то</li>
                                <li>Что-то</li>
                                <li>Что-то</li>
                                <li>Что-то</li>
                                <li>Что-то</li>
                            </ul>
                            <div className="course-price">1000 ₽</div>
                            <a href="#" className="cta-button">
                                Выбрать курс
                            </a>
                        </div>

                        {/* Курс для профессионалов */}
                        <div className="course-card">
                            <div className="course-icon">🏆</div>
                            <span className="course-level">Экспертный уровень</span>
                            <h3>Для профессионалов</h3>
                            <p>
                                Мастер-класс для главных бухгалтеров и финансовых директоров
                            </p>
                            <ul className="course-features">
                                <li>Что-то</li>
                                <li>Что-то</li>
                                <li>Что-то</li>
                                <li>Что-то</li>
                                <li>Что-то</li>
                            </ul>
                            <div className="course-price">1000 ₽</div>
                            <a href="#" className="cta-button">
                                Выбрать курс
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default Courses;
