import React, { Component } from "react";

import Input from "../../../components/UI/Input/Input";

class Contact extends Component {
    state = {
        name: '',
        email: '',
        address: {
            street: '',
            postalcode: ''
        }
    }

    render () {
        let form = (
            <form>
                <Input inputType="input" type="text" placeholder="Your Name" label="Name" name="name" />
                <Input inputType="input" type="text" placeholder="Your email" label="email" name="email" />
                <Input inputType="input" type="text" placeholder="Your Street" label="Street" name="street" />
                <Input inputType="input" type="text" placeholder="Your Postalcode" label="Postalcode" name="postalcode" />
            </form>
        )
        return(
            <div>
                <h4>Enter Your Contact Details</h4>
                {form}
            </div>
        );
    }
};

export default Contact;