import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import UserForm from "./components/UserForm";
import CounterEffect from "./components/CounterEffect";
import RegisterForm from "./components/RegisterForm";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <UserForm />
      <Navbar title="myPortfolio" username="Andrew" />
      <h1>Ciao React</h1>


      <div>
        <button onClick={() => setCount(prevCount => prevCount + 1)}>+</button>
        <button
          onClick={() => setCount(prevCount => prevCount > 0 ? prevCount - 1 : 0)}
        >
          -
        </button>
        <h1>Contatore: {count}</h1>
      </div> */}

      <RegisterForm />

      {/* <CounterEffect/> */}
    </>
  );
}

export default App;
