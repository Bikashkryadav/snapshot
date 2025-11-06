import style from "./Style/Bottom.module.css"
import logo from "../logo/Snapshop.png"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faTiktok } from '@fortawesome/free-brands-svg-icons';
import { faHouse, faStore, faAddressCard, faPhone } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom'

const Bottom = () => {
    return (
        <>
            <div className={style.Bottom_container}>
                <div className={style.Bottom_left}>
                    <h1><img className={style.logo_image} src={logo} alt="logo" /></h1>
                    <p>Delivering local.instantly.</p>
                    <p>Connecting nearby shops to you for fast, reliable delivery.</p>
                </div>
                <div className={style.Bottom_center}>
                    <h1>Quick Links</h1>
                    <Link to="/" className={style.bottom_center_links}><FontAwesomeIcon icon={faHouse} />Home</Link>
                    <Link to="/" className={style.bottom_center_links}><FontAwesomeIcon icon={faStore} />Stores</Link>
                    <Link to="/Login/About" className={style.bottom_center_links}><FontAwesomeIcon icon={faAddressCard} />About</Link>
                    <Link className={style.bottom_center_links}><FontAwesomeIcon icon={faPhone} />Contact</Link>
                </div>
                <div className={style.Bottom_right}>
                    <h1>Follow Us</h1>
                    <a href="/"><FontAwesomeIcon icon={faFacebook} color="#1877F2" />Facebook</a>
                    <a href="/"><FontAwesomeIcon icon={faInstagram} color=" #d62976" />Instagram</a>
                    <a href="/"><FontAwesomeIcon icon={faTiktok} color="#FE2C55" />TikTok</a>
                </div>
            </div>
            <div className={style.right}>
                <p className={style.bottom_right_p}>&copy;2025 Snapshop. Alrights reserved</p>
            </div>
        </>
    )
}

export default Bottom