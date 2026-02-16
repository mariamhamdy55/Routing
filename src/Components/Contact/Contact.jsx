import React, { useEffect, useState } from 'react'
import style from './Contact.module.css'

export default function Contact() {
  let [focusedInputs, setFocusedInputs] = useState({
    userName: false,
    userAge: false,
    userEmail: false,
    userPassword: false
  })

  let handleInputChange = (e) => {
    let { name, value } = e.target;
    setFocusedInputs(prev => ({
      ...prev,
      [name]: value.length > 0
    }));
  }
  useEffect(() => {
    document.title = "Contact";
  }, []);
  
  return (
    <>
      <div className={style.contact}>
        <div className="px-4 container-lg">
          <h1 className='text-uppercase  text-center fw-bold py-2'>contact section</h1>
          <div className={style.starIcon}>
            <i class="fa-solid fa-star"></i>
          </div>
          <form className='container-lg pt-3'>
            <div class="mb-3">
              <label for="userName" className={`${focusedInputs.userName ? style.labelVisible : style.labelHidden} position-relative`}>userName : </label>
              <input type="text" className="form-control border-0 shadow-sm p-3 " name="userName" onChange={handleInputChange} placeholder='userName' />
            </div>
            <div class="mb-3">
              <label for="userAge" className={`${focusedInputs.userAge ? style.labelVisible : style.labelHidden} position-relative`}>userAge : </label>
              <input className="form-control border-0 shadow-sm p-3 " name="userAge" onChange={handleInputChange} placeholder='userAge' />
            </div>
            <div class="mb-3">
              <label for="userEmail" className={`${focusedInputs.userEmail ? style.labelVisible : style.labelHidden} position-relative`}>userEmail : </label>
              <input type="email" className="form-control border-0 shadow-sm p-3 " name="userEmail" onChange={handleInputChange} placeholder='userEmail' />
            </div>
            <div class="mb-3">
              <label for="userPassword" className={`${focusedInputs.userPassword ? style.labelVisible : style.labelHidden} position-relative`}>userPassword : </label>
              <input className="form-control border-0 shadow-sm p-3 " name="userPassword" onChange={handleInputChange} placeholder='userPassword' />
            </div>
            <button className={style.btn}>Send Message</button>
          </form>
        </div>
      </div>
    </>
  )
}
