import React, { Component } from "react";

import ToolBar from "../Navigation/ToolBar/ToolBar";
import SideDrawer from "../Navigation/SideDrawer/SideDrawer";
import './Layout.css';

// const layout = ( props ) => {
//     return(
//     <React.Fragment>
//         <ToolBar />
//         <SideDrawer />
//         <main className="Content">
//             {props.children}
//         </main>
//     </React.Fragment>
//     );
// };

class Layout extends Component {

    state = {
        showSideDraw: false
    };

    SideDrawerClosedHandler = () => {
        this.setState({showSideDraw: false})
    }

    showSideDrawerHandler = ()  =>{
        this.setState({showSideDraw: true})
    }

    render() {
        return(
            <React.Fragment>
                <ToolBar clicked={this.showSideDrawerHandler} />
                <SideDrawer show={this.state.showSideDraw} closed={this.SideDrawerClosedHandler} />
                <main className="Content">
                    {this.props.children}
                </main>
            </React.Fragment>
        )
    }
}

export default Layout;