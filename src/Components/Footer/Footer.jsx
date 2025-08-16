import "./Footer.css"
import logo from "../img/logo.png"

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__container-contacts">
                    <div className="footer__contacts-box">
                        <a href="#" className="footer__logo-link">
                            <img className="logo" src={logo} alt="" /></a>
                        <ul className="footer__contacts">
                            <li className="footer__contact-item">
                                Пн - Сб 9.00 - 18.00
                            </li>
                            <li className="footer__contact-item">
                                Email: <a href="mailto:contact@logistics.com">contact@logistics.com</a>
                            </li>
                            <li className="footer__contact-item">
                                Тел: <a href="tel:+375112365489">(375) 112 365 489</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    )
}