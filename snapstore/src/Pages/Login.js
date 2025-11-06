import style from "./style/Login.module.css";
import logo from "../logo/Snapshop.png";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
const Login = () => {
    const Navigate = useNavigate()
    const [showsignup, setshowsignup] = useState(true);
    const [showPopup, setShowPopup] = useState(false);
    const [verify, setverify] = useState(false);
    const [loading, setLoading] = useState(false);
    const [pin, setPin] = useState("");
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
                    if (!data.value) {
                        return
                    }
                    return;
                }

                if (data.value) {
                    Navigate("/");
                    return;
                }
            } catch (error) {
                console.error("Error checking customer:", error);
            }
        };

        checkUser();
    }, [Navigate]);


    const [signupformData, setsignupFormData] = useState({
        name: "",
        email: "",
        password: "",
    });
    const signup_event = (e) => {
        const { name, value } = e.target;
        setsignupFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
    // const setemail = signupformData.email
    const signupSubmit = async (e) => {
        e.preventDefault();

        if (!signupformData.name || !signupformData.email || !signupformData.password) {
            toast.error("Please fill all fields!");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/customer/signup`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(signupformData)
            });

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.message)
                return
            }
            if (data.message) {
                toast.success(data.message);
                setverify(data.value);
                // setsignupFormData({ name: "", password: "" });
                return
            }
        } catch (err) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };
    const [min, setMin] = useState("")
    const [sec, setSec] = useState("")
    const timer = () => {
        let t = 2 * 60;
        const timers = setInterval(() => {
            const m = Math.floor(t / 60);
            const s = t % 60;
            setMin(m);
            setSec(s);
            console.log(`${m}:${s < 10 ? "0" : ""}${s}`);
            if (t-- <= 0) clearInterval(timers);
        }, 1000);
        return () => clearInterval(timers);
    }
    if (verify) {
        timer()
    }
    const verifyCode = async () => {
        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/customer/verify`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    "email": signupformData.email,
                    "pin": pin
                })
            });

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.message)
                return
            }
            if (data.message) {
                toast.success(data.message)
                setverify(data.value)
                setsignupFormData({ email: "", name: "", password: "" })
                setshowsignup(true)
            }
        } catch (error) {
            toast.error(error)

        } finally {
            setLoading(false)
        }
    };

    // useEffect(() => {
    //     let t = 2 * 60;
    //     const timer = setInterval(() => {
    //         const m = Math.floor(t / 60);
    //         const s = t % 60;
    //         console.log(`${m}:${s < 10 ? "0" : ""}${s}`);
    //         if (t-- <= 0) clearInterval(timer);
    //     }, 1000);
    //     return () => clearInterval(timer);
    // }, []);

    const resendCode = async () => {

        toast.info("Verification code resent!");
    };

    // Login function
    const [loginfromdata, setloginfromdata] = useState({ Lemail: "", Lpassword: "" })
    const login_event = (e) => {
        const { name, value } = e.target;
        setloginfromdata((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }
    const loginSubmit = async (e) => {
        e.preventDefault()

        if (!loginfromdata.Lemail || !loginfromdata.Lpassword) {
            toast.error("Please fill all fields!");
            return;
        }
        setLoading(true);
        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/customer/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(loginfromdata),
                credentials: "include"
            });

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.message)
                return
            }
            if (data.message) {
                toast.success(data.message);
                setloginfromdata({ Lemail: "", Lpassword: "" });
                if (data.value) {
                    Navigate("/")
                }
                return
            }
        } catch (error) {
            toast.error(error)

        } finally {
            setLoading(false)
        }
    }
    return (
        <>
            <ToastContainer />
            <div className={style.Login_container}>
                {/* -------- LEFT SIDE (LOGO + INTRO) -------- */}
                <div className={style.login_logo_container}>
                    <img src={logo} alt="Logo" />
                    <h1>Shop local.</h1>
                    <h1>Get it Fast.</h1>
                    <p className={style.disp_text}>
                        SnapStore connects you with stores near you for instant delivery.
                    </p>
                </div>

                {/* -------- RIGHT SIDE (FORM) -------- */}
                <div className={style.form_container}>
                    <div className={style.forms}>
                        {showsignup ? (
                            /* ---------------- LOGIN FORM ---------------- */
                            <form className={style.form_login} onSubmit={loginSubmit}>
                                <p className={style.form_header}>Login</p>
                                <div className={style.input_value}>
                                    <label>Email or Number</label>
                                    <input name="Lemail" value={loginfromdata.Lemail} onChange={login_event} type="text" placeholder="Email or Number" />
                                </div>
                                <div className={style.input_value}>
                                    <label>Password</label>
                                    <input name="Lpassword" value={loginfromdata.Lpassword} onChange={login_event} type="password" placeholder="Password" />
                                </div>
                                <p>
                                    Forgot password?{" "}
                                    <b className={style.forget}>Reset</b>
                                </p>
                                <button type="submit" className={style.Login_btn}>
                                    {loading ? "Processing..." : "Login"}
                                </button>
                                <p className={style.account}>
                                    Don’t have an account?{" "}
                                    <b
                                        className={style.Link_btn}
                                        onClick={() => setshowsignup(!showsignup)}
                                    >
                                        Sign Up
                                    </b>
                                </p>
                            </form>
                        ) : (
                            /* ---------------- SIGNUP FORM ---------------- */
                            <form className={style.form_signup} onSubmit={signupSubmit}>
                                <p className={style.form_header}>Sign Up</p>
                                <div className={style.input_value}>
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        value={signupformData.email}
                                        onChange={signup_event}
                                        placeholder="Email"
                                        name="email"
                                    />
                                </div>
                                <div className={style.input_value}>
                                    <label>Name</label>
                                    <input
                                        type="text"
                                        value={signupformData.name}
                                        onChange={signup_event}
                                        placeholder="Full name"
                                        name="name"
                                    />
                                </div>
                                <div className={style.input_value}>
                                    <label>Password</label>
                                    <input
                                        type="password"
                                        value={signupformData.password}
                                        onChange={signup_event}
                                        placeholder="Password"
                                        name="password"
                                    />
                                </div>
                                <div className={style.term}>
                                    <input type="checkbox" required id="terms" />
                                    <label htmlFor="terms">
                                        I agree with{" "}
                                        <span
                                            onClick={() => setShowPopup(true)}
                                            className={style.term_link}
                                        >
                                            terms, conditions, and privacy policy
                                        </span>
                                    </label>
                                </div>
                                <button
                                    className={style.Login_btn}
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading ? "Processing..." : "Sign Up"}
                                </button>
                                <p className={style.account}>
                                    Already have an account?{" "}
                                    <b
                                        className={style.Link_btn}
                                        onClick={() => setshowsignup(!showsignup)}
                                    >
                                        Login
                                    </b>
                                </p>
                            </form>
                        )}
                    </div>

                    <p>
                        Make your shop{" "}
                        <Link to="/register" className={style.Link_btn}>
                            Online...
                        </Link>
                    </p>
                </div>
            </div>

            {/* -------- VERIFY POPUP -------- */}
            {verify && (
                <div className={style.popup_overlay}>
                    <div className={style.popup_box}>
                        <p>Check your email for verification code!</p>
                        <div className={style.input_value}>
                            <label>PIN code</label>
                            <input
                                type="text"
                                placeholder="XXXX"
                                value={pin}
                                onChange={(e) => setPin(e.target.value)}
                            />
                        </div>
                        <div className={style.verify_btns}>
                            <button className="btn" onClick={resendCode}>
                                Resend in{min}:{sec}
                            </button>
                            <button className="btn" onClick={verifyCode}>
                                {loading ? "Processing..." : "Verify"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* -------- TERMS / PRIVACY POPUP -------- */}
            {showPopup && (
                <div className={style.popup_overlay}>
                    <span
                        className={style.close_btn}
                        onClick={() => setShowPopup(false)}
                    >
                        ×
                    </span>
                    <div className={style.popup_box}>
                        {/* ---- TERMS ---- */}
                        <div className={style.popup_container}>
                            <h1>Terms & Conditions</h1>
                            <p>
                                Welcome to SnapShop. By using our platform, you agree to the
                                following terms and conditions:
                            </p>
                            <p>
                                <b>Service Usage –</b> SnapShop connects customers with local
                                stores for browsing, ordering, and delivery.
                            </p>
                            <p>
                                <b>Account Responsibility –</b> You are responsible for
                                maintaining confidentiality of your account.
                            </p>
                            <p>
                                <b>Order & Payment –</b> All orders placed are final. Payments
                                are securely processed through trusted gateways.
                            </p>
                            <p>
                                <b>Delivery –</b> Delivery times depend on store availability and
                                location.
                            </p>
                            <p>
                                <b>Prohibited Activities –</b> Fraud or unauthorized access is
                                strictly prohibited.
                            </p>
                            <p>
                                <b>Liability –</b> SnapShop is not responsible for product
                                quality. That lies with the store.
                            </p>
                            <p>
                                <b>Changes –</b> Continued use means you accept updated terms.
                            </p>
                        </div>

                        <hr />

                        {/* ---- REFUND POLICY ---- */}
                        <div className={style.popup_container}>
                            <h1>Refund, Cancellation & Dispute Policy</h1>
                            <p>
                                <b>Order Cancellation –</b> You may cancel only when status is
                                “Processing”.
                            </p>
                            <p>
                                <b>No Cancellation After Dispatch –</b> Once “On the Way”,
                                cancellation isn’t allowed.
                            </p>
                            <p>
                                <b>Refund Eligibility –</b> Refunds apply only to cancelled
                                “Processing” orders.
                            </p>
                            <p>
                                <b>Disputes –</b> Wrong or damaged product? Raise within 24
                                hours.
                            </p>
                            <p>
                                <b>Resolution –</b> SnapShop coordinates fair resolutions with
                                stores.
                            </p>
                        </div>

                        <hr />

                        {/* ---- PRIVACY POLICY ---- */}
                        <div className={style.popup_container}>
                            <h1>Privacy Policy</h1>
                            <p>
                                <b>Data Collection –</b> We collect basic info for service
                                purposes.
                            </p>
                            <p>
                                <b>Use of Data –</b> Used for orders, support, and improvements.
                            </p>
                            <p>
                                <b>Third Parties –</b> Shared only for order fulfillment.
                            </p>
                            <p>
                                <b>Security –</b> Your data is encrypted and safe.
                            </p>
                            <p>
                                <b>Cookies –</b> We use cookies for a better experience.
                            </p>
                            <p>
                                <b>Your Rights –</b> You may request correction or deletion.
                            </p>
                            <p>
                                <b>Policy Updates –</b> Updates appear on this page.
                            </p>
                        </div>
                        <p>
                            By continuing to use SnapShop, you agree to our Terms & Conditions
                            and Privacy Policy.
                        </p>
                    </div>
                </div>
            )}
        </>
    );
};

export default Login;
