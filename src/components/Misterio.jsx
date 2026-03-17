import { Header } from "./Header"
import { BannerInicio } from "./BannerInicio"
import { CardPopular } from "./CardPopular"

export const Misterio = ({ image }) => {
    return (
        <>
            <div
                className=""
                style={{
                    backgroundImage: "url('/public/hauntedd.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center"

                }}
            >


                <Header />
                <BannerInicio categoria="Terror Original" titulo="HAUNTED" usuario="3058" temporada="8 temporadas" formato="TV-ME" popular="#5 En Show colombia" />


                <div className="container mt-5">
                    <h3 style={{ color: "#ffffff", fontFamily: "'Terrorplate'", }}>Popular En USS.</h3>

                    <div className="d-flex gap-3">
                        <CardPopular img="./terror2.jpg" />
                        <CardPopular img="./terror3.jpg" />
                        <CardPopular img="./terror4.jpg" />
                        <CardPopular img="./terror5.jpg" />
                        <CardPopular img="./haunted.jpg" />
                    </div>
                </div>

            </div>

        </>
    )
}