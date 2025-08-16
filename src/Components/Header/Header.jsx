import "./Header.css"
import logo from "../img/logo.png"
import instagram from "../img/Instagram.svg"
import linkdin from "../img/Linkdin.svg"
import twitter from "../img/Twitter.svg"
import vector from "../img/Vector.svg"


export default function Header() {
    return (
        <header className="header">
            <div className="header__container">
                <div className="header__container-contacts">
                    <div className="header__contacts-box">
                        <a href="#"><img className="logo" src={logo} alt="" /></a>
                        <ul className="header__contacts">
                            <li className="header__contact-item">
                                Пн - Сб 9.00 - 18.00
                            </li>
                            <li className="header__contact-item">
                                Email: <a href="mailto:contact@logistics.com">contact@logistics.com</a>
                            </li>
                            <li className="header__contact-item">
                                Тел: <a href="tel:+375112365489">(375) 112 365 489</a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="header__navigation">
                    <div className="header__nav-box">
                        <div className="nav__container">
                            <ul className="header__nav-items">
                                <li className="nav__items">
                                    <a href="#">Главная</a>
                                </li>
                                <li className="nav__span">
                                </li>
                                <li className="nav__items">
                                    <a href="#">О нас</a></li>
                                <li className="nav__span">
                                </li>
                                <li className="nav__items">
                                    <a href="#">Проекты</a>
                                </li>
                                <li className="nav__span">
                                </li>
                                <li className="nav__items">
                                    <a href="#">Контакты</a>
                                </li>
                            </ul>
                            <ul className="header__links">
                                <li className="header__link-item">
                                    <a href="#">
                                        <img src={instagram} alt="" /></a>
                                </li>
                                <li className="header__link-item">
                                    <a href="#">
                                        <img src={linkdin} alt="" /></a>
                                </li>
                                <li className="header__link-item">
                                    <a href="#">
                                        <img src={vector} alt="" /></a>
                                </li>
                                <li className="header__link-item">
                                    <a href="#">
                                        <img src={twitter} alt="" /></a>
                                </li>
                            </ul>
                            
                        </div>
                    </div>
                    <div className="header__info">
                        <div className="header__info-box">
                            <h1 className="header__logo">
                                Доставим ваш груз в любую точку мира
                            </h1>
                            <p className="header__info-text">
                                Будущее логистических технологий начинается с нас
                            </p>
                         <a href="#" class="header__link-btn button">
                            Получить быстрый расчет
                        </a>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}