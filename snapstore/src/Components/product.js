import React, { useState } from 'react'
import style from "./Style/product.module.css"
import rumpum from "../logo/rum pum.jpeg"
function Product() {
    const [showPopup, setShowPopup] = useState(false);
    const [qty, setQty] = useState(1)
    return (
        <>
            <div className={style.product_container}>
                <div className={style.product_img_container}>
                    <span className={style.discount_badge}>15% OFF</span>
                    <img onClick={() => setShowPopup(true)} src={rumpum} alt='rum_pum' />
                </div>
                <div className={style.product_details}>
                    <p className={style.name}>Rum Pum Noodles</p>
                    <p className={style.dis}>Instant Spicy Noodles 70g</p>
                    <p className={style.price}>Rs. 20</p>
                    <button>Add to list</button>
                </div>
            </div>
            {showPopup && (
                <div className={style.popup_overlay}>
                    <div className={style.popup_box}>
                        <span className={style.close_btn} onClick={() => setShowPopup(false)}>×</span>
                        <span className={style.discount_badge}>15% OFF</span>
                        <img src={rumpum} alt="rum_pum" className={style.popup_img} />
                        <h2>Rum Pum Noodles</h2>
                        <p>Instant Spicy Noodles 70g</p>
                        <p className={style.popup_price}>Rs. 20</p>
                        <div className={style.qty_box}>
                            <button className={style.qty_btn} onClick={() => setQty(qty > 1 ? qty - 1 : 1)} >-</button>
                            <span className={style.qty_display}>{qty}</span>
                            <button className={style.qty_btn} onClick={() => setQty(qty + 1)}>+</button>
                        </div>
                        <button className={style.popup_add}>Add to list</button>
                    </div>
                </div>
            )}
        </>
    )
}

export default Product
