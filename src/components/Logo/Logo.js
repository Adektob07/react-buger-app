import React from "react";

import BurgerLogo from '../../Assets/Images/27.1 burger-logo.png.png';
import './Logo.css';

const Logo = (props) => {
    return(
        <div className="Logo" style={{height: props.height}}>
            <img src={BurgerLogo} alt="Burger-logo"/>
        </div>        
    )
};

export default Logo;