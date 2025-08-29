import React from "react";

import './BuildController.css';

const buildController = ( props ) => {
    return(
    <div className="BuildController">
        <div className="Label">{props.label}</div>
        <button className="Less" onClick={props.remove} disabled={props.disabled}>Less</button>
        <button className="More" onClick={props.added}>More</button>
    </div>
    )
};

export default buildController; 