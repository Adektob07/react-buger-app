import React, { Component } from "react";

import Button from "../../UI/BackDrop/Button/Button";

class OrderSummary extends Component {
    componentDidUpdate() {
        console.log('Did Mount')
    };

    render () {

        const ingredientSummary = Object.keys(this.props.ingredients).map(igKey => {
            return (
                <li key={igKey}>
                    <span style={{textTransform: "capitalize"}}> {igKey} </span> : {this.props.ingredients[igKey]}
                </li>
            )
        })

        return(
            <React.Fragment>
                <h3>Your Order</h3>
                <p>A delicious Burger with the followng ingredients:</p>
                <ul>
                    {ingredientSummary}
                </ul>
                <h3>Total Price: {this.props.totalPrice.toFixed(2)}</h3>
                <p>continue to checkout?</p>
                <Button className='Danger' clicked={this.props.cancelPurchase}>Cancel</Button>
                <Button className='Success' clicked={this.props.proceedToPurchase}>Proceed</Button>
            </React.Fragment>
        )
    }
}

export default OrderSummary;