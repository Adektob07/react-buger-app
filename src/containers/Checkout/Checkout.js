import React, { Component } from "react";
import { Route, Routes } from 'react-router-dom';

import CheckoutSummary from "../../components/Order/CheckoutSummary/CheckoutSummary";
import ContactForm from "./ContactForm/ContactForm";

class CheckOut extends Component {
    state = {
        ingredients: {
            meat: 1,
            bacon: 1,
            cheese: 1,
            salad: 1
        }     
    }

    componentDidMount () {
        // const query = new URLSearchParams(this.props.location.search);
        // const ingredients = {};
        // for(let param of query.entries) {
        //     ingredients[param[0]] = +param[1]
        // };
        // this.setState({ ingredients: ingredients })
    }

    cancelCheckoutHandler = () => {
        // this.props.history.goBack()
    };

    proceedToCheckoutHandler = () => {
        // this.props.history.replace('/checkout/contact-data');
       
    }


    render () {
    return (
        <div>
            <CheckoutSummary 
            ingredients={this.state.ingredients}
            cancelCheckout={this.cancelCheckoutHandler}
            proceedToCheckout={this.proceedToCheckoutHandler}
            />
            
            <Routes>
            <Route path ="/contact-data" element={ <ContactForm /> }/>
            </Routes>
        </div>
    )
    }
};

export default CheckOut;