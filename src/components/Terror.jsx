import { Header } from "./Header"
import { TerrorPopular } from "./TerrorPopular"
import { BannerInicio } from "./BannerInicio"

export const Terror = ({ image }) => {
    return (
        <>
            <div
                className=""
                style={{
                    backgroundImage: "url('/public/misterio.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center"

                }}
                
            >
                

                <Header />
                <BannerInicio categoria="Misterio Original" titulo="SHOUTER ISLAND" usuario="2137" temporada="1 temporadas" formato="TV-ME" popular="#10 En Show colombia" />
                <TerrorPopular image="misterio3.jpg" />
                
            </div>

            
        </>
    )
}