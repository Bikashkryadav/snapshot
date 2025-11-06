import React, { useEffect, useState } from 'react'
import style from "./Style/Header.module.css"
import logo from "../logo/snapshop2.png"
import { Link } from 'react-router-dom'
import P_icon from "../logo/profile.png"
import { toast, ToastContainer } from 'react-toastify'
function Header() {
    const [islogin, setlogin] = useState()
    const [dropbox, setdropbox] = useState(false)
    const [showPopup, setShowPopup] = useState(false)
    const [updatepopup, setupdatepopup] = useState(false)
    useEffect(() => {
        const checkUser = async () => {
            try {
                const response = await fetch(`${process.env.REACT_APP_API_URL}/customer/check`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                });

                const data = await response.json();

                if (!response.ok) {
                    if (data.value) {
                        setlogin(!data.value)
                    }
                    return;
                }
                if (data.value) {
                    setlogin(data.value)
                    return;
                }
            } catch (error) {
                console.error("Error checking customer:", error);
            }
        };

        checkUser();
    }, []);
    const logout = async () => {
        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/customer/logout`, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
            });

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.message)
                return;
            }
            if (data.message) {
                toast.success(data.message)
                window.location.reload();
                return;
            }
        } catch (error) {
            toast.error(error)
        }
    }
    return (
        <>
            <ToastContainer />
            <div className={style.header_container}>
                <Link to="/" className={style.header_left}>
                    <img className={style.logo} src={logo} alt='logo' />
                </Link>
                <div className={style.header_right}>
                    <Link to="/How_it_works" className={style.header_btn}>How it works</Link>
                    <Link to="/Login/About" className={style.header_btn}>About</Link>
                    {islogin ? (
                        <>
                            <div className={style.profile}>
                                <img onClick={() => setdropbox(!dropbox)} src={P_icon} alt='P_icon' />
                                {dropbox && (
                                    <div className={style.dropbox}>
                                        <button onClick={() => setShowPopup(true)} className={style.btn}>Profile</button>
                                        <Link to="/Order" className={style.btn}>Order </Link>
                                        <button className={style.btn} onClick={() => logout()}>Log out</button>
                                    </div>
                                )}
                            </div>
                        </>
                    ) :
                        (
                            <Link to="/Login" className={style.header_btn}>Login</Link>
                        )}
                </div>
            </div>
            {showPopup && (
                <>
                    <div className={style.popup_overlay}>
                        <span className={style.close_btn} onClick={() => setShowPopup(false)}>×</span>
                        <div className={style.popup_box}>
                            <p>UserName:-</p>
                            <p>Email:-</p>
                            <p>Number:-</p>
                            <button onClick={() => setupdatepopup(true)} className={style.update_btn}>Update</button>
                            <button className={style.delete_acc_btn}>Delete account</button>
                        </div>
                    </div>

                    {updatepopup && (
                        <>
                            <div className={style.popup_overlay}>
                                <span className={style.close_btn} onClick={() => setupdatepopup(false)}>×</span>
                                <div className={style.popup_box}>
                                    <form className={style.form_container}>
                                        <div className={style.input_box}>
                                            <label>UserName:</label>
                                            <input type='text' placeholder='Username' />
                                        </div>
                                        <div className={style.input_box}>
                                            <label>Email:</label>
                                            <input type='text' placeholder='Email' />
                                        </div>
                                        <div className={style.input_box}>
                                            <label>Number:</label>
                                            <input type='text' placeholder='Number' />
                                        </div>
                                        <div className={style.input_box}>
                                            <label>New password:</label>
                                            <input type='password' placeholder='password' />
                                        </div>
                                        <button className={style.update_btn}>Save</button>
                                    </form>
                                </div>
                            </div>
                        </>

                    )}
                </>
            )
            }
        </>
    )
}

export default Header
