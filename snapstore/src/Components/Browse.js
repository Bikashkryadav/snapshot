import React from 'react'
import style from "./Style/Browse.module.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCoffee, faShirt, faPrescriptionBottleMedical, faCartShopping, faBook } from '@fortawesome/free-solid-svg-icons';
function Browse() {
    return (
        <>
            <div className={style.Browse_container}>
                <div className={style.browse_header}>Browse Stores</div>
                <div className={style.browse_shops_container}>
                    <div className={style.browse_shops}>
                        <FontAwesomeIcon icon={faCoffee} size='2x' color='#ffd752' />
                        <p className={style.shops_tittle}>Cefa</p>
                    </div>
                    <div className={style.browse_shops}>
                        <FontAwesomeIcon icon={faCartShopping} size='2x' color='#ffd752' />
                        <p className={style.shops_tittle}>Groceries</p>
                    </div>
                    <div className={style.browse_shops}>
                        <FontAwesomeIcon icon={faPrescriptionBottleMedical} size='2x' color='#ffd752' />
                        <p className={style.shops_tittle}>Pharmacies</p>
                    </div>
                    <div className={style.browse_shops}>
                        <FontAwesomeIcon icon={faShirt} size='2x' color='#ffd752' />
                        <p className={style.shops_tittle}>Clothes</p>
                    </div>
                    <div className={style.browse_shops}>
                        <FontAwesomeIcon icon={faBook} size='2x' color='#ffd752' />
                        <p className={style.shops_tittle}>stationery</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Browse
