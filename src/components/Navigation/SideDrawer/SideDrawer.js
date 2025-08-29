import React from "react";

import Logo from "../../Logo/Logo";
import NavItems from "../NavItems/NavItems";
import BackDrop from "../../UI/BackDrop/BackDrop";

import './SideDrawer.css';

const SideDrawer = (props) => {

    let connectClasses;

    if(!props.show) {
        connectClasses = props.className ? 'Open' : 'Close';
    }
    return(
        <React.Fragment>
            <BackDrop show={props.show} clicked={props.closed} />
            <div className={`SideDrawer ${connectClasses}`}>
                <div className="Logoss">
                    <Logo />
                </div>
                <nav>
                    <NavItems />
                </nav>
            </div>
        </React.Fragment>
    )
};

export default SideDrawer;