import React from 'react'
import style from "./Style/Disp.module.css"
function Disp() {
    return (
        <>
            <div className={style.disp_container}>
                <div className={style.disp_header}>
                    <h1>Shop local.</h1>
                    <h1>Get it Fast.</h1>
                </div>
                <div className={style.disp_bottom}>
                    <p className={style.disp_text}>
                        SnapStore connects you with stores near you for instant delivery.
                    </p>
                    <button className={style.disp_btn}>Start shopping</button>
                </div>
            </div>
        </>
    )
}

export default Disp
