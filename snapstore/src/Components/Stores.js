import React from 'react'
import style from "./Style/Stores.module.css"
import shops from "../logo/shops.jpg"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
function Stores() {
    return (
        <>
            <div className={style.shops_container}>
                <div className={style.image_conatiner}>
                    <img src={shops} alt='shops' />
                </div>
                <div className={style.shops_details}>
                    <p className={style.shops_name}>Bikash kr yadav hair salon</p>
                    <p className={style.shops_rates}>2.4 <FontAwesomeIcon icon={faStar} color='#ffd752' /></p>
                    <Link to="/shop" className="btn">Enter</Link>
                </div>
            </div>
        </>
    )
}

export default Stores
