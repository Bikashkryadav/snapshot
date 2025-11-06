import React from 'react'
import style from "./style/About.module.css"
import carlogo from "../logo/carlogo.png"
import CEO from "../logo/CEO2.jpg"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faCartShopping, faGear, faTruck, faMessage, faCreditCard, faClock, faLocationDot, faChartLine } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
function About() {
    return (
        <>
            <div className={style.About_coantainer}>
                <div className={style.About_header}>
                    <div className={style.about_header_left}>
                        <h1 className={style.h1}>Connecting Local</h1>
                        <h1 className={style.h1}>Stores to Local People</h1>
                        <p className={style.p}>
                            SnapShop is a fast and reliable online marketplace
                            that helps local stores go digitall-making it easier
                            for neargy customers to order what they need and
                            get it delivered quickly.
                        </p>
                        <Link to="/" className="btn">Get started<FontAwesomeIcon icon={faArrowRight} /></Link>
                    </div>
                    <div className={style.about_header_right}>
                        <img src={carlogo} alt='car_logo' />
                    </div>
                </div>
                <div className={style.About_Mission}>
                    <h1 className={style.h1}>Our Mission</h1>
                    <p className={style.p}>
                        We believe that every store deserve to be online.
                        SnapShop provides tools for small and loacl businesses
                        to sell their products online, manage orders easily,
                        and reach nearby customers without delay.
                    </p>
                    <div className={style.about_mission_logos_container}>
                        <div className={style.about_mission_logo}>
                            <FontAwesomeIcon icon={faCartShopping} size='2x' color='#ffd752' />
                            <b className={style.b}>Online</b>
                            <b className={style.b}>Marketplace</b>
                        </div>
                        <div className={style.about_mission_logo}>
                            <FontAwesomeIcon icon={faGear} size='2x' color='#ffd752' />
                            <b className={style.b}>Easy Store</b>
                            <b className={style.b}>Management</b>
                        </div>
                        <div className={style.about_mission_logo}>
                            <FontAwesomeIcon icon={faTruck} size='2x' color='#ffd752' />
                            <b className={style.b}>Fast Local</b>
                            <b className={style.b}>Delivery</b>
                        </div>
                        <div className={style.about_mission_logo}>
                            <FontAwesomeIcon icon={faMessage} size='2x' color='#ffd752' />
                            <b className={style.b}>Real-Time</b>
                            <b className={style.b}>Support</b>
                        </div>
                    </div>
                </div>
                <div className={style.About_why}>
                    <h1 className={style.h1}>Why Choose SnapShop?</h1>
                    <div className={style.about_why_all}>
                        <div className={style.about_why_conatiner}>
                            <FontAwesomeIcon icon={faClock} color='#ffd752' />
                            <div className={style.about_why_conatiner_right}>
                                <b className={style.b}>Fast Deliveries</b>
                                <p className={style.p}>
                                    Orders from local stores reach you
                                    within minutes.
                                </p>
                            </div>
                        </div>
                        <div className={style.about_why_conatiner}>
                            <FontAwesomeIcon icon={faLocationDot} color='#ffd752' />
                            <div className={style.about_why_conatiner_right}>
                                <b className={style.b}>Local Focus</b>
                                <p className={style.p}>
                                    We connect customers to stores in their own neighbothood.
                                </p>
                            </div>
                        </div>
                        <div className={style.about_why_conatiner}>
                            <FontAwesomeIcon icon={faCreditCard} color='#ffd752' />
                            <div className={style.about_why_conatiner_right}>
                                <b className={style.b}>Easy Payments</b>
                                <p className={style.p}>
                                    Secure online payments with instant confirmations.
                                </p>
                            </div>
                        </div>
                        <div className={style.about_why_conatiner}>
                            <FontAwesomeIcon icon={faChartLine} color='#ffd752' />
                            <div className={style.about_why_conatiner_right}>
                                <b className={style.b}>Smart Growth</b>
                                <p className={style.p}>
                                    Digital visibility for your local business.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={style.About_out_team}>
                    <h1 className={style.h1}>Meet Our Team</h1>
                    <div className={style.profile_container}>
                        <img src={CEO} alt='CEO_img' />
                        <div className={style.our_team_details}>
                            <b className={style.b}>Bikash kr yadav</b>
                            <p className={style.p}>CEO/Designer/DEV</p>
                        </div>
                    </div>
                </div>
                <div className={style.About_out_online_shop}>
                    <h1 className={style.h1}>Make Your Shop Online. Improve Your Sell.</h1>
                    <p className={style.p}>Join Itundreds of local businesses using SnapShop to grow their sales and serve their customers fasters.</p>
                    <Link to="/register" className='btn'>Go Online</Link>
                </div>
            </div>
        </>
    )
}

export default About
