import logo from './logo.svg';
import './App.css';
import Greet from './components/Greet';
import Welcome from './components/Welcome';
import Message from './components/message';
import Counter from './components/Counter';

function App() {
  return (
    <div className="App">
      <Counter />
      {/* <Message /> */}
      {/* <Greet name="Alice"  heroname="Wonder Woman">
        <p>This is children props</p>
      </Greet>
      <Greet name="Bob" heroname="Spiderman">
        <button>Action</button>
      </Greet>
      <Greet name="Charlie" heroname="Batman"/>

      <Welcome name="David" heroname="Superman"/>
      <Welcome name="Eve" heroname="Wonder Woman"/>
      <Welcome name="Frank" heroname="Spiderman"/> */}

    </div>
  );
}

export default App;
