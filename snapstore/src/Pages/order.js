import { useEffect, useState } from "react";
import Header from "../Components/Header"
import style from "./style/order.module.css"
import { useNavigate } from "react-router-dom";
const Order = () => {
    const [showPopup, setShowPopup] = useState(false);
    const Navigate = useNavigate()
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
                        Navigate("/");
                        return
                    }
                    return;
                }
                if (data.value) {
                    return;
                }
            } catch (error) {
                console.error("Error checking customer:", error);
            }
        };

        checkUser();
    }, [Navigate]);

    return (
        <>
            <Header />
            <div className={style.order_container}>
                <div className={style.order_header}>My Order</div>
                <table className={style.table}>
                    <tr className={style.tr}>
                        <th className={style.th}>No.</th>
                        <th className={style.th}>Stores Name</th>
                        <th className={style.th}>No of Item</th>
                        <th className={style.th}>Total price</th>
                        <th className={style.th}>Status</th>
                    </tr>
                    <div className={style.date}>2025/10/19</div>
                    <tr onClick={() => setShowPopup(true)} className={style.tr_r}>
                        <td className={style.td_no}>1</td>
                        <td className={style.td_name}>abcdefghijknmonpqrstuvwxyz</td>
                        <td className={style.td}>500</td>
                        <td className={style.td}>NRP:-505</td>
                        <td className={style.td_way}>On the way</td>
                    </tr>
                </table>
                {showPopup && (
                    <div className={style.popup_overlay}>
                        <div className={style.popup_box}>
                            <span className={style.close_btn} onClick={() => setShowPopup(false)}>×</span>
                            <table className={style.popup_table}>
                                <tr className={style.popup_tr}>
                                    <th className={style.popup_th}>No.</th>
                                    <th className={style.popup_th}>Name</th>
                                    <th className={style.popup_th}>Price</th>
                                    <th className={style.popup_th}>Qty</th>
                                </tr>
                                <tr className={style.popup_tr}>
                                    <td className={style.popup_td}>1</td>
                                    <td className={style.popup_td}>Rum Pum</td>
                                    <td className={style.popup_td}>NRP:-20</td>
                                    <td className={style.popup_td}>1</td>
                                </tr>
                            </table>
                            <button className={style.edit_btn}>Edit order</button>
                            <button className={style.cancel_btn}>Cancel order</button>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

export default Order