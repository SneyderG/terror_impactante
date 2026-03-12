import "../stylesheests/fuentes.css"
export const BannerInicio = ({categoria, titulo, usuario, temporada, formato, popular, descripcion, imagen }) => {
    return (
        <>


            <div className="container mt-5">
                <div className="row">
                    <div className="col-6">

                        <div className="d-flex flex-column justify-content-center h-100 gap-5">
                            <div>
                                <div>
                                    <p style={{ color: "#ffffff", fontFamily:"'Terrorplate'", }}>{categoria}</p>
                                    <h1 style={{ color: "#ffffff", fontFamily:"'Terrorplate'", }}>{titulo}</h1>
                                </div>
                                <div className="d-flex gap-2">
                                    <p style={{ color: "#ffffff" , fontFamily:"'Terrorplate'", }}>{usuario}</p>
                                    <p style={{ color: "#ffffff", fontFamily:"'Terrorplate'", }}>{temporada}</p>
                                    <button className="btn btn-outline-secondary" type="submit">{formato}</button>
                                </div>
                                <div className="mt-5">
                                    <h3 style={{ color: "#ffffff", fontFamily:"'Terrorplate'", }}>{popular}</h3>
                                </div>
                                <div className="mt-2">
                                    <p style={{ color: "#ffffff", fontFamily:"'Terrorplate'", }}>{descripcion}</p>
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