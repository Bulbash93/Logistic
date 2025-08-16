import "./Price.css"

export default function Price() {
    return (
        <section className="price">
            <div className="container price__container">
                <h2 className="price__title">Наши лучшие предложения</h2>
                <div className="price__blog">
                <div className="price__blg-box">
                    <div className="price__box">
                    <div className="price__top">
                    <p className="price__box-title">Базовое</p>
                    <p className="price__box-text"><span>$39</span>/ месяц</p>
                    </div>
                    <ul className="price__list">
                        <li className="price__list-item">Полное страхование</li>
                        <li className="price__list-item">400 км</li>
                        <li className="price__list-item">Покупки по тарифам в режиме реального времени</li>
                    </ul>
                    <a href="#" class="header__link-btn button">
                        Выбрать предложение
                    </a>
                </div>
                </div>
                <div className="price__blg-box">
                    <div className="price__box">
                    <div className="price__top">
                    <p className="price__box-title">Стандартное</p>
                    <p className="price__box-text"><span>$59</span>/ месяц</p>
                    </div>
                    <ul className="price__list">
                        <li className="price__list-item">Полное страхование</li>
                        <li className="price__list-item">700 км</li>
                        <li className="price__list-item">Покупки по тарифам в режиме реального времени</li>
                    </ul>
                    <a href="#" class="header__link-btn button">
                        Выбрать предложение
                    </a>                
                    </div>
                </div>
                <div className="price__blg-box">
                    <div className="price__box">
                    <div className="price__top">
                    <p className="price__box-title">Премиум</p>
                    <p className="price__box-text"><span>$89</span>/ месяц</p>
                    </div>
                    <ul className="price__list">
                        <li className="price__list-item">Полное страхование</li>
                        <li className="price__list-item">Без ограничений</li>
                        <li className="price__list-item">Покупки по тарифам в режиме реального времени</li>
                    </ul>
                    <a href="#" class="header__link-btn button">
                        Выбрать предложение
                    </a>                
                    </div>
                </div>
            </div>
            </div>
        </section>
    )
}