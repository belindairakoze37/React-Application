// This file demostrate the use of functional component in React. 
// Functional components are simple JavaScript functions that return JSX. 
// They are used to create reusable UI elements in a React application. 
// In this example, we have a functional component called Greet that returns a greeting message.

// The Greet component is imported and used in the App component, which is the main component of the application.
// The App component renders the Greet component inside a div with the class name "App".
// The Greet component is defined as a constant using an arrow function syntax.
// The Greet component returns an h1 element with the text "Hello, Belinda!".
// The Greet component is exported as the default export of the file, so it can be imported and used in other files.
// The importance of using a default export is that it allows the component to be imported without using curly braces, making it easier to use in other files and also changing the way the component is consumed.


// Here  we are importing the React library, which is necessary for creating React components and using JSX syntax.
import React from 'react';  

const Greet = (props) => {
    console.log(props);
    return (
        <div>
            <h1>Hello, {props.name} a.k.a {props.heroname}</h1>
            {props.children}
        </div>
    )
}

export default Greet;

// We export the Greet component as a default export from greet.js file. This is what allows to import a component with any other name.