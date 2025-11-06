import React, { useState } from 'react'
import style from "./style/Shop.module.css"
import Header from '../Components/Header'
import Shop_img from "../logo/shops.jpg"
import Product from '../Components/product'
function Shop() {
    const [showPopup, setShowPopup] = useState(false)
    const [reviews, setReviews] = useState([
        { name: "Sita", text: "Very tasty noodles!", rating: 5 },
        { name: "Ram", text: "Good for quick snack.", rating: 4 }
    ])
    const [newReview, setNewReview] = useState("")
    const [newRating, setNewRating] = useState(5)

    const addReview = () => {
        if (newReview.trim() === "") return
        setReviews([...reviews, { name: "Anonymous", text: newReview, rating: newRating }])
        setNewReview("")
        setNewRating(5)
    }
    return (
        <>
            <div className={style.shop_conatiners}>
                <Header />
                <div className={style.shop_header_container}>
                    <div className={style.cover_of_img}></div>
                    <img src={Shop_img} alt='Shop_banner' />
                    <div className={style.shop_details}>
                        <h2>Fresh Mart Grocery Store</h2>
                        <p>📍 Kathmandu • 1.2 km away</p>
                        <p>⭐ 4.8 (120 reviews)</p>
                        <div onClick={() => setShowPopup(true)} className={style.discount_banner}>🔥 Add comment</div>
                    </div>
                </div>
                {showPopup && (
                    <div className={style.popup_overlay}>
                        <div className={style.popup_box}>
                            <span className={style.close_btn} onClick={() => setShowPopup(false)}>×</span>
                            <div className={style.reviews_section}>
                                <h3>Reviews</h3>
                                {reviews.map((r, idx) => (
                                    <div key={idx} className={style.review_card}>
                                        <p className={style.review_name}>{r.name}</p>
                                        <p className={style.review_text}>{r.text}</p>
                                        <p className={style.review_rating}>{"⭐".repeat(r.rating)}</p>
                                    </div>
                                ))}
                            </div>

                            <div className={style.add_review}>
                                <select value={newRating} onChange={(e) => setNewRating(Number(e.target.value))}>
                                    <option value={5}>⭐⭐⭐⭐⭐</option>
                                    <option value={4}>⭐⭐⭐⭐</option>
                                    <option value={3}>⭐⭐⭐</option>
                                    <option value={2}>⭐⭐</option>
                                    <option value={1}>⭐</option>
                                    <option value={0}>😠</option>
                                </select>
                                <input
                                    type="text"
                                    placeholder="Write your review..."
                                    value={newReview}
                                    onChange={(e) => setNewReview(e.target.value)}
                                />
                                <button onClick={addReview}>Add Review</button>
                            </div>
                        </div>
                    </div>
                )}
                <div className={style.discount_container}>
                    <h1>Diwali and Chhath</h1>
                    <div className={style.product_list}>
                        <Product />
                        <Product />
                        <Product />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Shop
