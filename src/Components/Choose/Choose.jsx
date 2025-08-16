import "./Choose.css"
import choose_img from "../img/choose.jpg"

export default function Choose() {
    return (
        <section className="choose">
            <div className="container choose__container">
                <div className="choose__img">
                    <img src={choose_img} alt="" />
                </div>
                <div className="choose__box">
                    <div className="choose__info">
                        <h2 className="choose__info-title">Мы создаем возможность для раскрытия потенциала</h2>
                        <p className="choose__info-text">Использование гибких механизмов для составления подробного резюме тонной стратегии, способствующей совместной работе над общим ценностным предложением</p>
                    </div>
                    <div className="choose__info-blog">
                        <ul className="choose__info-box">
                            
                            <li className="choose__info-box-text"><span></span>глобальное отслеживание</li>
                            <li className="choose__info-box-text"><span></span>безопасная упаковка</li>
                            <li className="choose__info-box-text"><span></span>своевременная доставка</li>
                        </ul>
                        <ul className="choose__info-box">
                            <li className="choose__info-box-text"><span></span>отплавляем любые товары</li>
                            <li className="choose__info-box-text"><span></span>поддержка 24/7
                            </li>
                            <li className="choose__info-box-text"><span></span>оптимальная цена
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}