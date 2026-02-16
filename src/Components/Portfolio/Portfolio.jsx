import React, { useEffect, useState } from 'react'
import style from './portfolio.module.css'
import img1 from '../../assets/poert1.png'
import img2 from '../../assets/port2.png'
import img3 from '../../assets/port3.png'

export default function Portfolio() {

  let [selectedImg, setSelectedImg] = useState(null);

  let openImg = (img) => {
    setSelectedImg(img)
  }
  let closeImg = () => {
    setSelectedImg(null)
  }

  useEffect(() => {
    document.title = "Portfolio"
  }, [])

  return (
    <>
      <div className={`${style.portfolio} text-center`}>
        <div className="container d-flex justify-content-center flex-column">
          <h1 className='text-uppercase fw-bold pt-4'>portfolio component</h1>
          <div className={style.starIcon}>
            <i class="fa-solid fa-star"></i>
          </div>
          <div className="row py-3 g-5">
            <div className="col-md-12 col-lg-4">
              <div className={style.portImg}>
                <img className='w-100 rounded-2' src={img1} alt="" />
                <div className={style.overlay} onClick={() => openImg(img1)}>
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>
            <div className="col-md-12 col-lg-4">
              <div className={style.portImg}>
                <img className='w-100 rounded-2' src={img2} alt="" />
                <div className={style.overlay} onClick={() => openImg(img2)}>
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>
            <div className="col-md-12 col-lg-4">
              <div className={style.portImg}>
                <img className='w-100 rounded-2' src={img3} alt="" />
                <div className={style.overlay} onClick={() => openImg(img3)}>
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>
            <div className="col-md-12 col-lg-4">
              <div className={style.portImg}>
                <img className='w-100 rounded-2' src={img1} alt="" />
                <div className={style.overlay} onClick={() => openImg(img1)}>
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>
            <div className="col-md-12 col-lg-4">
              <div className={style.portImg}>
                <img className='w-100 rounded-2' src={img2} alt="" />
                <div className={style.overlay} onClick={() => openImg(img2)}>
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>
            <div className="col-md-12 col-lg-4">
              <div className={style.portImg}>
                <img className='w-100 rounded-2' src={img3} alt="" />
                <div className={style.overlay} onClick={() => openImg(img3)}>
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {selectedImg && (
        <div className={style.imgModal} onClick={closeImg}>
          <div className={style.modalContent}>
            <img src={selectedImg} alt="" />
          </div>
        </div>
      )}
    </>
  )
}
