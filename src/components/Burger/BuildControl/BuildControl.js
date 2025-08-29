import React from "react";

import BuildController from "./BuildController/BuildController";
import './BuildControl.css';

const controls = [
    { label: 'Salad', type: 'salad' },
    { label: 'Meat', type: 'meat' },
    { label: 'Cheese', type: 'cheese' },
    { label: 'Bacon', type: 'bacon' }
]

const buildControl = (props) => {
    return(
        <div className="BuildControls">
             <p>Current Price: <strong> {props.price.toFixed(2)} </strong> </p>
            {controls.map(ctrl => {
              return  <BuildController 
              key={ctrl.label} 
              label={ctrl.label} 
              added={() => props.ingredientAdd(ctrl.type)} 
              remove={() => props.ingredientDeduct(ctrl.type)} 
              disabled={props.disabled[ctrl.type]} 
              />
        })}
        <button 
        className="OrderButton"
        disabled={!props.purchaseAble}
        onClick={props.popUp}
        >ORDER NOW</button>
        </div>
    )
};

export default buildControl;