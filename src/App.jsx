import { useState } from "react";
import validator from "validator";
import "./App.css";

function App() {
  const [errorMessage, setErrorMessage] = useState("");

  const checkDetails = (value) => {
    if (validator.isCreditCard(value)) {
      setErrorMessage("This is An Valid Card Details");
    } else {
      setErrorMessage("please enter An Valid Card Details");
    }
  };

  return (
    <>
     <div className="card-style">
      <h1>Credit Card Validator</h1>
  <div className="card-chip"></div>
  <div className="card-input">
    <input
      type="text"
      placeholder="XXXX XXXX XXXX XXXX"
      onChange={(e) => checkDetails(e.target.value)}
    />
    <span>{errorMessage}</span>
  </div>
</div>

    </>
  );
}

export default App;
