import "./Global.css"
import global from "../img/global.jpg"
import time from "../img/time.ico"
import money from "../img/money.ico"
import global_big from "../img/global-big.jpg"
import global_small from "../img/global-small.jpg"

export default function Global() {
    return (
        <section className="global">
        <img src={global} alt="" className="global__img" />
            <div className="container global__container">
                <div className="global__blog">
                    <div className="global__blog-info">
                    <h2 className="global__title">
                        Мы предоставляем полный спектр глобальных логистических решений
                    </h2>
                    <p className="global__text">
                        Оптимальный подбор маршрута: авто, авиа, ж/д Белая доставка с гарантией безопасности и прозрачности
                    </p>
                    <div className="global__box">
                        <div className="global__box-span">
                        <span className="span__global-box">
                            <img src={time} alt="" />
                        </span>
                        <p className="global__text-time">
                            Доставка в срок
                        </p>
                        </div>
                        <div className="global__box-span">
                        <span className="span__global-box">
                            <img src={money} alt="" />
                        </span>
                        <p className="global__text-cost">
                            Стоимость 
                        </p>
                        </div>
                    </div>
                    </div>
                    <div className="global__blog-img">
                        <img className="global__blog-img-big" src={global_big} alt="" />
                        <img className="global__blog-img-small" src={global_small} alt="" />
                    </div>
                </div>
                <div className="global__stat">
                    <div className="stat__box">
                    <p className="stat__num">1493</p>
                    <span className="stat__info">
                            
                        </span>
                    <p className="stat__packages">
                        Доставлено
                    </p>
                    </div>
                    <div className="stat__box">
                    <p className="stat__num">4232</p>
                     <span className="stat__info">
                            
                        </span>
                    <p className="stat__clients">
                        Удовлетворенные клиенты
                    </p>
                    </div>
                </div>
            </div>
        </section>
    )
}