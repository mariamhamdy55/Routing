import React from 'react'
import NavBar from '../NavBar/NavBar'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'

export default function Layout() {
    return (
        <div>
            <NavBar />
            {/* <div className="container p-5 m-5"> */}
                <Outlet />
            {/* </div> */}

            <Footer />
        </div>
    )
}
