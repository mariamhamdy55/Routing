import React from 'react'

export default function Footer() {
    return (
        <>
            <div className="footer p-5">
                <div className="container text-white py-5 text-center">
                    <div className="row g-3">
                        <div className='col-sm-4'>
                            <h3>LOCATION</h3>
                            <p>2215 John Daniel Drive</p>
                            <p>Clark, MO 65243</p>
                        </div>
                        <div className='col-sm-4'>
                            <h3>AROUND THE WEB</h3>
                            <div className="social-icons py-2">
                                <div className="social-icon">
                                    <i className="s fa-brands fa-facebook"></i></div>
                                <div className="social-icon">
                                    <i className="fa-brands fa-twitter"></i>
                                </div>
                                <div className="social-icon">
                                    <i className="fa-brands fa-linkedin"></i>
                                </div>
                                <div className="social-icon">
                                    <i className="fa-solid fa-globe"></i>
                                </div>
                            </div>
                        </div>
                        <div className='col-sm-4'>
                            <h3>AROUND FREELANCER</h3>
                            <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="copyright text-center p-3 text-white">
                <p>Copyright © Your Website 2021</p>
            </div>
        </>
    )
}
