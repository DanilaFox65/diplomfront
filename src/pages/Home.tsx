// src/pages/Home.tsx
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Home: React.FC = () => {
    return (
        <>
            <Header />

            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <h1>Бухгалтерский учёт — это увлекательно!</h1>
                    <p>
                        Освойте сложные концепты через игры, симуляторы и интерактивные кейсы.
                        Превратите скучные проводки в захватывающий квест!
                    </p>
                    <div className="hero-buttons">
                        <a href="#" className="cta-button">Начать обучение</a>
                        <a href="#" className="secondary-button">Попробовать демо</a>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="container">
                    <h2 className="section-title">Почему наш подход работает</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">🎮</div>
                            <h3>Игровое обучение</h3>
                            <p>Квесты, уровни и достижения превращают сложные темы в увлекательные вызовы</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🧩</div>
                            <h3>Практические симуляторы</h3>
                            <p>Реальные кейсы с автоматической проверкой и мгновенной обратной связью</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📊</div>
                            <h3>Визуализация данных</h3>
                            <p>Графики и диаграммы помогают понять связь между операциями и отчетами</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Game Preview Section */}
            <section className="game-preview">
                <div className="container">
                    <h2 className="section-title">Попробуйте наши игры</h2>
                    <div className="game-container">
                        <h3>"Проводочный квест"</h3>
                        <p>Составьте правильные проводки, чтобы пройти уровень и спасти виртуальную компанию</p>
                        <div className="game-placeholder">
                            [Здесь будет интерактивный игровой модуль]
                        </div>
                        <a href="#" className="secondary-button">Играть сейчас</a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default Home;
