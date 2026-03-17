import { Header } from "./Header"
import { CardPopular } from "./CardPopular"
import { BannerInicio } from "./BannerInicio"


export const Suspenso = ({ image }) => {
    return (
        <>
            <div
                className=""
                style={{
                    backgroundImage: "url('/public/suspenso1.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center"

                }}

            >

                <Header />
                <BannerInicio categoria="Suspenso Original" titulo="A CIEGAS" usuario="5137" temporada="Pelicula 3h 20min" formato="TV-ME" popular="#4 En Show colombia" />

                <div className="container mt-5">
                    <h3 style={{ color: "#ffffff", fontFamily: "'Terrorplate'", }}>Popular En Peru</h3>
                    <div className="d-flex gap-4">
                        <CardPopular img="./suspenso2.jpg "  />
                        <CardPopular img="./suspenso3.webp" />
                        <CardPopular img="./suspenso4.webp" />
                        <CardPopular img="./suspenso5.webp" />
                        <CardPopular img="./suspenso6.jpg" />
                    </div>
                </div>

            </div>


        </>
    )
}