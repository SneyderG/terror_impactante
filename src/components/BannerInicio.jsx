import "../stylesheests/fuentes.css"
export const BannerInicio = () => {
    return (
        <>


            <div className="container mt-5">
                <div className="row">
                    <div className="col-6">

                        <div className="d-flex flex-column justify-content-center h-100 gap-5">
                            <div>
                                <div>
                                    <p style={{ color: "#ffffff", fontFamily:"'Terrorplate'", }}>Terror Original</p>
                                    <h1 style={{ color: "#ffffff", fontFamily:"'Terrorplate'", }}>Haunted👻</h1>
                                </div>
                                <div className="d-flex gap-2">
                                    <p style={{ color: "#ffffff" , fontFamily:"'Terrorplate'", }}>2057</p>
                                    <p style={{ color: "#ffffff", fontFamily:"'Terrorplate'", }}>89season</p>
                                    <button className="btn btn-outline-secondary" type="submit">TV-MA</button>
                                </div>
                                <div className="mt-5">
                                    <h3 style={{ color: "#ffffff", fontFamily:"'Terrorplate'", }}>📺 #1 in TV Shows Today</h3>
                                </div>
                                <div className="mt-2">
                                    <p style={{ color: "#ffffff", fontFamily:"'Terrorplate'", }}> Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sint optio ullam eos, inventore dolore doloremque quisquam dolor eligendi delectus, vel id ipsum eveniet! Voluptatum ab reprehenderit alias quo laudantium. Quibusdam?</p>
                                </div>
                                <div className="d-flex gap-4">

                                    <img height="40" src="./public/play.png" alt="" />

                                    <img height="40" src="./public/info.png" alt="" />

                                </div>

                            </div>
                        </div>

                    </div>

                    <div>

                    </div>
                </div>
            </div>

        </>
    )
}