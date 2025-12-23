import React from 'react'
import '../css/Navbar.css'
import { CiShoppingBasket } from "react-icons/ci";

function Navbar() {
    return (
        <div className='navbar-container'>
            <nav className='navbar'>
                <ul className='unlist'>
                    PRODUCT SHOP
                    <a href="">                <li>İletişim</li>
                    </a>
                    <li>
                        <CiShoppingBasket className='basket' />
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default Navbar