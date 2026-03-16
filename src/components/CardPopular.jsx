export const CardPopular = ({img}) => {
    return (
        <>


            <div className="position-relative">
                <img className="rounded-3" width="200" height="150" src={img}  alt="" class="border border-3 rounded-3" />
                <span style={{ color: "#ffffff", fontFamily: "'Terrorplate'", }} className="position-absolute bottom-0 start-0 text-white p-2">
                    Lugar tranquilo 😊
                </span>
            </div>

        </>
    );
};