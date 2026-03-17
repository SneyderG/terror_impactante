import { CardPopular } from "./CardPopular";

export const ListaPopular = ({ image }) => {
    return (
        <>
            <div className="container mt-5">
                <h3 style={{ color: "#ffffff", fontFamily: "'Terrorplate'", }}>Popular En Colombia</h3>

                <div className="d-flex gap-3">
                    <CardPopular img="./terror2.jpg" />
                    <CardPopular img="./terror3.jpg" />
                    <CardPopular img="./terror4.jpg" />
                    <CardPopular img="./terror5.jpg" />
                    <CardPopular img="./haunted.jpg" />

                    {/* 
                    <div className="position-relative">
                        <img className="rounded-3" width="200" height="150" src="./public/terror2.jpg" alt="" class="border border-3 rounded-3" />
                        <span style={{ color: "#ffffff", fontFamily: "'Terrorplate'", }} className="position-absolute bottom-0 start-0 text-white p-2">
                            THE HOUSE
                        </span>
                    </div>

                    <div className="position-relative">
                        <img className="rounded-3" width="200" height="150" src="./public/terror3.jpg" alt="" class="border border-3 rounded-3" />
                        <span style={{ color: "#ffffff", fontFamily: "'Terrorplate'", }} className="position-absolute bottom-0 start-0 text-white p-2">
                            HAUNTE HOUSE 2
                        </span>
                    </div>

                    <div className="position-relative">
                        <img className="rounded-3" width="200" height="150" src="./public/terror4.jpg" alt="" class="border border-3 rounded-3" />
                        <span style={{ color: "#ffffff", fontFamily: "'Terrorplate'", }} className="position-absolute bottom-0 start-0 text-white p-2">
                            A HAUNTE HOUSE
                        </span>
                    </div>

                    <div className="position-relative">
                        <img className="rounded-3" width="200" height="150" src="./public/terror5.jpg" alt="" class="border border-3 rounded-3" />
                        <span style={{ color: "#ffffff", fontFamily: "'Terrorplate'", }} className="position-absolute bottom-0 start-0 text-white p-2">
                            HAUNTE HOUSE
                        </span>
                    </div>

                    <div className="position-relative">
                        <img className="rounded-3" width="200" height="150" src="./public/terror2.jpg" alt="" class="border border-3 rounded-3" />
                        <span style={{ color: "#ffffff", fontFamily: "'Terrorplate'", }} className="position-absolute bottom-0 start-0 text-white p-2">
                            HAUNTE HOUSE
                        </span>
                    </div>
 */}
                </div>
            </div>
        </>
    );
};