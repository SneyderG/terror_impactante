import { Header } from "./Header"
import { ListaPopular } from "./ListaPopular"
import { BannerInicio } from "./BannerInicio"

export const Misterio = ({image}) => {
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
                <ListaPopular image="misterio4.jpg"/>
            </div>
        </>
    )
}