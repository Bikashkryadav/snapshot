import React from 'react'
import Header from '../Components/Header'
import Disp from '../Components/Disp'
import Browse from '../Components/Browse'
import Stores from '../Components/Stores'
import style from "./style/Home.module.css"
import Bottom from '../Components/Bottom'
function Home() {
    return (
        <>
            <Header />
            <Disp />
            <Browse />
            <div className={style.Nearstores_container}>
                <div className={style.nearstores_tittle}>Near Stores</div>
                <div className={style.nearstores}>
                    <Stores />
                    <Stores />
                    <Stores />
                </div>
            </div>
            <Bottom />
        </>
    )
}

export default Home
