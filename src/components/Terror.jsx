import { Header } from "./Header"
import { CardPopular } from "./CardPopular"
import { BannerInicio } from "./BannerInicio"


export const Terror = ({ image }) => {
    return (
        <>
            <div
                className=""
                style={{
                    backgroundImage: "url('/public/oficial.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center"

                }}

            >

                <Header />
                <BannerInicio categoria="Misterio Original" titulo="SHOUTER ISLAND" usuario="2137" temporada="1 temporadas" formato="TV-ME" popular="#10 En Show colombia" />

                <div className="container mt-5">
                    <h3 style={{ color: "#ffffff", fontFamily: "'Terrorplate'", }}>Popular En Colombia</h3>
                    <div className="d-flex gap-4">
                        <CardPopular img="./misterio.jpg" />
                        <CardPopular img="./misterio3.jpg" />
                        <CardPopular img="./misterio4.jpg" />
                        <CardPopular img="./misterio5.jpg" />
                        <CardPopular img="./misterio2.avif" />
                    </div>
                </div>

            </div>


        </>
    )
}