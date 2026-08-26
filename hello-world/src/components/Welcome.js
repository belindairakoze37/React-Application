// This file demonstrates the use of class components in React.
// Class components are ES6 classes that extend the React.
// Component class and have a render method that returns JSX.
// They are used to create reusable UI elements in a React application, and they can have state and lifecycle methods.
// In this example, we have a class component called Welcome that takes a name prop and returns a welcome message.

// Here we are importing the React library and the Component class from the 'react' package, which is necessary for creating class components and using JSX syntax.
import React, { Component } from 'react';


// This creates a React component called Welcome.
// The Welcome class extends the Component class from React, which means it inherits all the functionality of a React component.
class Welcome extends Component {

// The render method is a required method in class components that returns the JSX to be rendered on the screen.
// Render method tells React what to display on the UI / Screen. In this case, it returns an <h1> element with the text "Class Component".
  render() {
    return (
      <h1>Welcome, {this.props.name} a.k.a {this.props.heroname}</h1>
    )
  }
}


// Finally, we export the Welcome component so that it can be imported and used in other parts of the application.
export default Welcome;