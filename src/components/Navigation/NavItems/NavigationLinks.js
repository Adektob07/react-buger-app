import React from "react";
// import { NavLink } from 'react-router-dom';

import './NavigationLinks.css';

const NavigationLinks = (props) => {
    return(
        <li className="NavigationLinks">
           <a 
           href={props.link}
           className={props.active ? 'active' : ''}
           >
            {props.children}
            </a>
        </li>
        // <li>
        //     <NavLink to={props.link} exact className={props.active ? 'active' : ''}>
        //         {props.children}
        //     </NavLink>
        // </li>
        
    )
};

export default NavigationLinks;