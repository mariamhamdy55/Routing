import React, { useEffect } from 'react'
import homeImg from '../../assets/avataaars.svg'
import style from './Home.module.css'

export default function Home() {
    useEffect(()=>{
        document.title = "Home"
    },[])
    return (
        <>
            <div className={`${style.home}`}>
                <div className="container p-5 d-flex flex-column justify-content-center align-items-center gap-2 text-white text-center">
                    <div>
                        <img className={`${style.homeImg} py-4`} src={homeImg} alt="" />
                    </div>
                    <h1 className='text-uppercase fw-bold'>start Framework</h1>
                    <div className='starIcon'>
                        <i class="fa-solid fa-star"></i>
                    </div>
                    <p>Graphic Artist - Web Designer - Illustrator</p>
                </div>
            </div>
        </>
    )
}
