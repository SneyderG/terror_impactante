import { CardPopular } from "./CardPopular";

export const TerrorPopular = ({ image }) => {
    return (
        <>
            
                <h3 style={{ color: "#ffffff", fontFamily: "'Terrorplate'", }}>Popular En Colombia</h3>

                <div className="d-flex gap-2">
                    <TerrorPopular img="./misterio.jpg" />
                    <TerrorPopular img="./star2.png" />
                    <TerrorPopular img="./misterio4.jpg" />
                    <TerrorPopular img="./terror5.jpg" />
                    <TerrorPopular img="./haunted.jpg" />
                </div>
            
        </>
    )
}