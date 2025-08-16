import "./Transport.css"
import avia from "../img/avia.jpg"
import auto from "../img/auto.jpg"
import sea from "../img/sea.jpg"
import train from "../img/train.jpg"

export default function Transporting() {
    return (
        <section className="transport">
            <div className="container">
                <h2 className="transport__title">
                    Способы доставки грузов
                </h2>
                <div className="transpotr__blog">
                    <a className="transport__link" href="#">
                    <div className="tarnsport__box">
                        <img className="transport__box-img" src={avia} alt="" />
                        <p className="transport__box-title">
                            Авиаперевозки
                        </p>
                    </div>
                    </a>
                    <a className="transport__link" href="#">
                    <div className="tarnsport__box">
                        <img className="transport__box-img" src={auto} alt="" />
                        <p className="transport__box-title">
                            Автомобильные перевозки
                        </p>
                    </div>
                    </a>
                    <a className="transport__link" href="#">
                    <div className="tarnsport__box">
                        <img className="transport__box-img" src={sea} alt="" />
                        <p className="transport__box-title">
                            Морские перевозки
                        </p>
                    </div>
                    </a>
                    <a className="transport__link" href="#">
                    <div className="tarnsport__box">
                        <img className="transport__box-img" src={train} alt="" />
                        <p className="transport__box-title">
                            Железнодорожные перевозки
                        </p>
                    </div>
                    </a>
                </div>
            </div>
        </section>

    )
}