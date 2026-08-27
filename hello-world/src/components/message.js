// This file demonstrates the use of state in a class component in React.
// State is a built-in object that allows components to create and manage their own data.
// It is used to store information that can change over time and affect the rendering of the component.
// In this example, we have a class component called Message that has a state property called message.
// The message state is initialized in the constructor method and can be updated using the setState method.
// When the state changes, React re-renders the component to reflect the new state.
import React , { Component } from 'react';

class Message extends Component {

    constructor() {
        // This is required because we are extending the Component class from React. It allows us to access the properties and methods of the parent class.
        super()
        // Here we are initializing the state of the component. The state is an object that contains a property called message, which is set to the string 'Welcome Visitor'.
        this.state = {
            message: 'Welcome Visitor'
        }
    }
    
    // This method is called when the button is clicked. It updates the state of the component by calling the setState method and passing in a new object with the updated message property.
    changeMessage() {
        this.setState({
            message: 'Thank you for subscribing'
        })
    }
    render() {
// We add paranthesis to the return statement because the jsx code is written in multiple lines. 
// If we don't add paranthesis, the return statement will only return the first line of the jsx code and the rest of the code will be ignored.
        return (
// We need an enclosing div tag to wrap the jsx code because React wants only one/ single element to be returned.
            <div>
                <h1>{this.state.message}</h1>
                <button onClick={() => this.changeMessage()}>Subscribe</button>
            </div>
        )
    }
}

export default Message;

// Note: If the message was to be sent from the app.js file as a property(props),It would not work coz props are immutable and cannot be changed.
// Incase we want to change the message based on user interaction, we need to use state instead of props.
// In this case, the solution is to use component state.
//  we are using state to manage the message because it can change over time based on user interaction (clicking the button).


// The first step is to initialize the state in the constructor method. We do this by creating a state object and setting the initial value of the message property to 'Welcome Visitor'.
// The second step is to create a method called changeMessage that will be called when the button is clicked. This method uses the setState method to update the message property in the state object to 'Thank you for subscribing'.
// The third step is to render the message in the component's render method. We do this by accessing the message property from the state object and displaying it in an h1 element.
// The fourth step is to add a button element that will trigger the changeMessage method when clicked. We do this by adding an onClick event handler to the button element and passing in a function that calls the changeMessage method.
// In summary, this code demonstrates how to use state in a class component in React to manage data that can change over time based on user interaction.