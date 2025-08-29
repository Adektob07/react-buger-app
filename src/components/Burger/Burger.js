import React from 'react';

import BurgerIngredient from './BurgerIngredients/BurgerIngrdients';
import './Burger.css';

const Burger = (props) => {

    //isKey returns the types: salad, meat, cheese ....
    // i returns the length

    let transformedIngredients = Object.keys(props.ingredients).map(igKey => {
            return [...Array(props.ingredients[igKey])].map((_, i) => {
                return <BurgerIngredient key={igKey + i} type={igKey} />;
            })
        }).reduce((prev, curr) => {
            return prev.concat(curr);
        }, []);

        if (transformedIngredients.length === 0) {
            transformedIngredients = <p>Please add ingredients</p>
        }

        return(
            <div className={`Burger ${props.className}`}>
                <BurgerIngredient type="bread-top" />
                    {transformedIngredients}
                <BurgerIngredient type="bread-buttom" />
            </div>
        )

};

export default Burger;