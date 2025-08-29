import React from "react";

import Logo from "../../Logo/Logo";
import NavItems from "../NavItems/NavItems";
import DrawerToggle from "../SideDrawer/DrawerToggle/DrawerToggle";
import './ToolBar.css';

const ToolBar = (props) => {
    return(
        <header className="ToolBar">
            <DrawerToggle clicked={props.clicked} />
            <div className="Logos">
                <Logo />
            </div>
            <nav className="DesktopOnly">
                <NavItems />
            </nav>         
        </header>
    )
};

export default ToolBar;