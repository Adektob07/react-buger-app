import React from "react";

import Burger from "../../Burger/Burger";
import Button from "../../UI/BackDrop/Button/Button";
import './CheckoutSummary.css';

const checkoutSummary = ( props ) => {
    return (
        <div className="CheckoutSummary">
            <h1>We hope you enjoy it.</h1>
            <div style={{width: '300px', height: '300px', margin: 'auto 20px'}}>
                <Burger ingredients={props.ingredients} />
            </div>
            <Button className="Danger" clicked={props.cancelCheckout}>Cancel</Button>
            <Button className="Success" clicked={props.proceedToCheckout}>Proceed</Button>
        </div>
    )
};

export default checkoutSummary;