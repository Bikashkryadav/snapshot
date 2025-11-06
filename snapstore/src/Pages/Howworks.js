import React from 'react'
import style from "./style/howworks.module.css"
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faCartShopping, faTruck, faClock, faLocationDot, faHouse, faTableList } from '@fortawesome/free-solid-svg-icons';

function Howworks() {
    return (
        <>
            <div className={style.works_container}>
                <div className={style.works_header_container}>
                    <h1 className={style.h1}>Shop Local.</h1>
                    <h1 className={style.h1}>Get it Fast.</h1>
                    <p className={style.p}>
                        SnapShop connects you with stores
                        near you for instant delivery.
                    </p>
                </div>
                <div className={style.works_customers_container}>
                    <h2 className={style.h2}>For Customers</h2>
                    <div className={style.process_details}>
                        <div className={style.details}>
                            <FontAwesomeIcon icon={faLocationDot} size='3x' color='#ffd752' />
                            <b>Browse</b>
                            <b>Nearby Stores</b>
                            <p className={style.p}>
                                Discover shops in your area by category or distance
                            </p>
                        </div>
                        <div className={style.details}>
                            <FontAwesomeIcon icon={faCartShopping} size='3x' color='#ffd752' />
                            <b>Place</b>
                            <b>Your Order</b>
                            <p className={style.p}>
                                Add items to your cart and pay securely online
                            </p>
                        </div>
                        <div className={style.details}>
                            <FontAwesomeIcon icon={faTruck} size='3x' color='#ffd752' />
                            <b>Fast Local</b>
                            <b>Delivery</b>
                            <p className={style.p}>
                                Get your order delivered within minutes from local stores
                            </p>
                        </div>
                    </div>
                    <Link to="/" className={style.how_btn}>Start Shopping <FontAwesomeIcon icon={faArrowRight} /></Link>
                </div>
                <div className={style.works_customers_container}>
                    <h2 className={style.h2}>For Store Owners</h2>
                    <div className={style.process_details}>
                        <div className={style.details}>
                            <FontAwesomeIcon icon={faHouse} size='3x' color='#ffd752' />
                            <b>Browse</b>
                            <b>Nearby Stores</b>
                            <p className={style.p}>
                                Discover shops in your area by category or distance
                            </p>
                        </div>
                        <div className={style.details}>
                            <FontAwesomeIcon icon={faTableList} size='3x' color='#ffd752' />
                            <b>Add your</b>
                            <b>Products</b>
                            <p className={style.p}>
                                Upload items with photos,
                                descriptions, and prices
                            </p>
                        </div>
                        <div className={style.details}>
                            <FontAwesomeIcon icon={faClock} size='3x' color='#ffd752' />
                            <b>Receive</b>
                            <b>Orders Fast</b>
                            <p className={style.p}>
                                Get real-time order notifications and deliver quickly
                            </p>
                        </div>
                    </div>
                    <Link to="/register" className={style.how_btn}>Register Your Store <FontAwesomeIcon icon={faArrowRight} /></Link>
                </div>
                <div className={style.works_bottom_container}>
                    <h2 className={style.h2}>
                        Smart, Local, and Easy to Use
                    </h2>
                    <p className={style.p}>
                        SnapShop connects you directly to nearby sellers, ensuring instant
                        deliveries, verified stores, and secure transactions.
                    </p>
                </div>
            </div>
        </>
    )
}

export default Howworks
