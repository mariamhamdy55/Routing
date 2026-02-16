import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function NavBar() {
    return (
        <>
            <nav className="navbar navbar-expand-lg py-4 position-fixed top-0 end-0 start-0 z-1">
                <div className="container">
                    <Link className="navbar-brand fw-bold fs-2 text-white" href="/">START FRAMEWORK</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0 fw-bold">
                            <li className="nav-item p-1">
                                <NavLink className="nav-link text-white" aria-current="page" to="/about">About</NavLink>
                            </li>
                            <li className="nav-item p-1">
                                <NavLink className="nav-link text-white" aria-current="page" to="/portfolio">Portfolio</NavLink>
                            </li>
                            <li className="nav-item p-1">
                                <NavLink className="nav-link text-white" aria-current="page" to="/contact">Contact</NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

        </>
    )
}
