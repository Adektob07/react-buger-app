import React from "react";

import NavigationLinks from "./NavigationLinks";
import './NavItems.css';

const NavItems = (props) => {
    return (
        <nav>
            <ul className="NavItems">
                <NavigationLinks link="/" active>Burger Builder</NavigationLinks>
                <NavigationLinks link="/checkout">Checkout</NavigationLinks>
            </ul>
        </nav>
    
    )
};

export default NavItems;