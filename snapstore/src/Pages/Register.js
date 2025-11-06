import React, { useState } from 'react'
import style from "./style/Register.module.css"
import logo from "../logo/Snapshop.png"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStore } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
function Register() {
    const [showsignup, setshowsignup] = useState(true)
    const [showPopup, setShowPopup] = useState(false)
    return (
        <>
            <div className={style.register_container}>
                <div className={style.Sheader_container}>
                    <Link to="/" className={style.Sheader_left}>
                        <img src={logo} alt='logo' />
                    </Link>
                    <div className={style.Sheader_right}>
                        <Link to='/' className={style.Sheader_right_links}>Home</Link>
                        <Link to="/Login/About" className={style.Sheader_right_links}>About</Link>
                        <Link to="/How_it_works" className={style.Sheader_right_links}>How it works</Link>
                    </div>
                </div>
                <div className={style.disp_conatiner}>
                    <FontAwesomeIcon icon={faStore} size='4x' />
                    <p>Make Your Shop Online.</p>
                    <p>Boost Your Sales.</p>
                </div>
                <div className={style.forms_container}>
                    {showsignup ? (
                        <form className={style.form_login}>
                            <p className={style.form_header}>Login</p>
                            <div className={style.input_value}>
                                <label>Email or Number</label>
                                <input type="text" placeholder="Email or Number" />
                            </div>
                            <div className={style.input_value}>
                                <label>Password</label>
                                <input type="password" placeholder="Password" />
                            </div>
                            <p>forget password? <b className={style.forget}>forget</b></p>
                            <button className={style.Login_btn}>Login</button>
                            <p className={style.account}>Do not have account? <b className={style.Link_btn} onClick={() => setshowsignup(!showsignup)} >Sign Up</b></p>
                        </form>
                    ) : (
                        <form className={style.form_signup}>
                            <p className={style.form_header}>Sign Up</p>
                            <div className={style.input_value}>
                                <label>Email</label>
                                <input type="text" placeholder="Email" />
                            </div>
                            <div className={style.input_value}>
                                <label>Number</label>
                                <input type="text" placeholder="Number" />
                            </div>
                            <div className={style.input_value}>
                                <label>Password</label>
                                <input type="password" placeholder="Password" />
                            </div>
                            <p className={style.term}>
                                <input type='checkbox' required />
                                i agree with terms <p onClick={() => setShowPopup(true)} className={style.term_link}> conditions and privacy policy </p>
                            </p>
                            <button className={style.Login_btn}>Sign Up</button>
                            <p className={style.account}>Already have account? <b className={style.Link_btn} onClick={() => setshowsignup(!showsignup)} >Login</b></p>
                        </form>
                    )}
                </div>
            </div>
            {showPopup && (
                <div className={style.popup_overlay}>
                    <span className={style.close_btn} onClick={() => setShowPopup(false)}>×</span>
                    <div className={style.popup_box}>
                        <h1>Terms & Conditions for Store Owners</h1>
                        <h3>Agreement</h3>
                        <p>By registering your store on SnapShop, you agree to follow all platform rules and legal requirements.</p>
                        <h3>Store Responsibilities</h3>
                        <ul>
                            <li>Provide accurate store name, address, contact, and business details.</li>
                        </ul>
                        <ul>
                            <li>Update stock, pricing, and discounts honestly.</li>
                        </ul>
                        <ul>
                            <li>Process orders quickly and professionally.</li>
                        </ul>
                        <h3>Order Acceptance & Delivery</h3>
                        <ul>
                            <li>Orders must be accepted promptly.</li>
                        </ul>
                        <ul>
                            <li>Once an order is accepted and marked "On the Way", cancellation is not allowed.</li>
                        </ul>
                        <ul>
                            <li>Delays or refusal without proper reason may result in penalties.</li>
                        </ul>
                        <h1>Refund, Cancellation & Dispute Policy</h1>
                        <h3>Order Cancellation</h3>
                        <ul>
                            <li>Store may cancel only if item is unavailable or operational issue before order is "On the Way".</li>
                        </ul>
                        <ul>
                            <li>Wrongful frequent cancellations may reduce store ranking.</li>
                        </ul>
                        <h3>Refund & Dispute Handling</h3>
                        <ul>
                            <li>In case of damaged/wrong product, store must cooperate for refund or replacement.</li>
                        </ul>
                        <ul>
                            <li>Disputes will be reviewed by SnapShop support for fair resolution.</li>
                        </ul>
                        <h1>Privacy Policy for Store Owners</h1>
                        <p>We collect and use store/business data only for verification, orders, delivery, payouts, and legal compliance.
                            No data is sold or shared unnecessarily.
                            You may request data update or deletion anytime.</p>
                        <h1>Full Privacy Policy for Store Owners</h1>
                        <h3>Data Collection & Usage</h3>
                        <p>We collect store details, owner identity, financial info, and operational data to enable
                            store onboarding, orders, payouts, reports, and compliance.</p>
                        <h3>Data Protection</h3>
                        <p>
                            All data is encrypted, securely stored, and never sold. Access is restricted to authorized systems only.
                        </p>
                        <h3>Data Control Rights</h3>
                        <p>Store owners may request data update, export, or deletion (as per legal compliance).</p>
                        <h1>Payout & Commission Policy</h1>
                        <ul>
                            <li>SnapShop charges a small commission per successful order.</li>
                        </ul>
                        <ul>
                            <li>Payouts are transferred to the store’s bank/UPI on a weekly or scheduled cycle.</li>
                        </ul>
                        <ul>
                            <li>Store must ensure correct financial details. SnapShop is not responsible for incorrect bank info given by store.</li>
                        </ul>
                        <h1>Delivery & Responsibility Policy</h1>
                        <ul>
                            <li>Store must pack items securely and ensure delivery partner receives correct order.</li>
                        </ul>
                        <ul>
                            <li>If product is damaged before pickup → Store responsible.</li>
                        </ul>
                        <ul>
                            <li>If damaged after dispatch → Responsibility depends on assigned delivery partner agreement.</li>
                        </ul>
                        <p>This document is legally binding. Continued use of SnapShop Partner means you fully accept all updated policies.</p>
                    </div>
                </div>
            )}
        </>
    )
}

export default Register
