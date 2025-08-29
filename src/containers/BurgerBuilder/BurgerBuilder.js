import React, { Component } from 'react';
// import { useNavigate } from 'react-router-dom';

import Burger from '../../components/Burger/Burger';
import BuildControl from '../../components/Burger/BuildControl/BuildControl';
import Modal from '../../components/UI/Modal/Modal';
import OrderSummary from '../../components/Burger/OrderSummaer/OrderSummary';

const INGREDIENT_PRICE = {
    salad: 0.3,
    bacon: 0.7,
    meat: 1.3,
    cheese: 0.4
};

class BurgerBuilder extends Component {

state = {
    ingredients: {
        cheese: 0,
        meat: 0,  
        salad: 0,
        bacon: 0  
    },
    totalPrice: 4,
    pruchase: false,
    purchasing: false
};

componentDidMount () {
   
};

updatePurchaseState (ingredients) {
    // const ingredients = {...this.state.ingredients};
    const sum = Object.keys(ingredients).map(igKey => {
        return ingredients[igKey]
    }).reduce((sum, el) => {
        return sum + el; //el is a number = ingredients[key]
    }, 0 );
    this.setState({pruchase: sum > 0})
}

addIngredientHandler = ( type ) => {
    const oldCount = this.state.ingredients[type];
    const updatedCount = oldCount + 1;
    const updatedIngredient = {
        ...this.state.ingredients
    }
    updatedIngredient[type] = updatedCount;
    const priceAddition = INGREDIENT_PRICE[type]; //price of each
    // console.log(priceAddition);
    const oldPrice = this.state.totalPrice; //old price = 4
    const newPrice = oldPrice + priceAddition;
    this.setState({ingredients: updatedIngredient, totalPrice: newPrice});
    this.updatePurchaseState(updatedIngredient);
};

removeIngredientHandler = ( type ) => {
    const oldCount = this.state.ingredients[type];
    if(oldCount <=0) {
        return;
    };
    const updatedCount = oldCount - 1;
    const updatedIngredient = {
        ...this.state.ingredients
    };
    updatedIngredient[type] = updatedCount;
    const priceDeduction = INGREDIENT_PRICE[type];
    const oldPrice = this.state.totalPrice;
    const newPrice = oldPrice - priceDeduction;
    this.setState({ingredients: updatedIngredient, totalPrice: newPrice});
    this.updatePurchaseState(updatedIngredient);
};

purchaseHandler = () => {
    this.setState({purchasing: true})
};

purchaseCancelHandler = () => {
    this.setState({purchasing: false})
};

purchaseContinueHandler = () => {
    const queryParms = [];
    for(let i in this.state.ingredients) {
        queryParms.push(encodeURIComponent(i) + '=' + encodeURIComponent(this.state.ingredients[i]));
    };
    const queryString = queryParms.join('&');
  // this.props.history.push({
    // pathname: '/checkout',
    // search: '?' + queryString
// })
};

    render() {
        const disableInfo = {
            ...this.state.ingredients, //takes the properties of excisting ingredients
        }
        for (let key in disableInfo) {
            disableInfo[key] = disableInfo[key] <= 0;
        };
        return(
            <React.Fragment>
                <Modal show={this.state.purchasing} modalClosed={this.purchaseCancelHandler}>
                    <OrderSummary 
                        ingredients={this.state.ingredients} 
                        totalPrice={this.state.totalPrice}
                        cancelPurchase={this.purchaseCancelHandler}
                        proceedToPurchase={this.purchaseContinueHandler}
                    />
                </Modal>
                <div>
                    <Burger ingredients={ this.state.ingredients } />
                </div>
                <BuildControl 
                    ingredientAdd={this.addIngredientHandler} 
                    ingredientDeduct={this.removeIngredientHandler} 
                    disabled={disableInfo}
                    popUp={this.purchaseHandler}
                    purchaseAble={this.state.pruchase}
                    price={this.state.totalPrice}
                />
            </React.Fragment>      
        );
    };
};

export default BurgerBuilder;