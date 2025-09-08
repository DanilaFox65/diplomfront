// Footer.tsx — компонент подвала сайта
import React from "react";

const Footer: React.FC = () => {
    return (
        <footer>
            <div className="container">
                <div className="footer-content">
                    <div className="footer-column">
                        <h3>Мой Бухучет</h3>
                        <p>
                            Инновационная платформа для изучения бухгалтерского учета через
                            геймификацию
                        </p>
                    </div>
                    <div className="footer-column">
                        <h3>Курсы</h3>
                        <ul>
                            <li><a href="#">Что-то</a></li>
                            <li><a href="#">Что-то</a></li>
                            <li><a href="#">Что-то</a></li>
                            <li><a href="#">Что-то</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3>Игры</h3>
                        <ul>
                            <li><a href="#">Что-то</a></li>
                            <li><a href="#">Что-то</a></li>
                            <li><a href="#">Что-то</a></li>
                            <li><a href="#">Что-то</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3>Контакты</h3>
                        <ul>
                            <li><a href="#">Обратная связь</a></li>
                            <li><a href="#">Для преподавателей</a></li>
                            <li><a href="#">Партнерство</a></li>
                        </ul>
                    </div>
                </div>
                <div className="copyright">
                    © 2025 Мойбухучет. Все права защищены.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
