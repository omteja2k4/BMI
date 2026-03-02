import { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [msg, setMsg] = useState("");
  const [resdisp, setResdisp] = useState(false);

  function calcBMI(e) {
    e.preventDefault();

    if (height === "" || weight === "") {
      setBmi("");
      setMsg("Invalid Entry");
      setResdisp(true);
      return;
    }

    const heig = Number(height) / 100;
    const calc = Number(weight) / (heig * heig);
    const finalBmi = calc.toFixed(1);

    if (calc < 19) {
      setMsg("Underweight");
    } else if (calc >= 19 && calc <= 25) {
      setMsg("Normal");
    } else {
      setMsg("Overweight");
    }

    setBmi(finalBmi);
    setResdisp(true);
  }

  function clear() {
    setHeight("");
    setWeight("");
    setBmi("");
    setMsg("");
    setResdisp(false);
  }

  return (
    <>
      <h1>BMI Calculator</h1>

      <form onSubmit={calcBMI}>
        <div>
          <label htmlFor="height">Height</label>
          <input
            id="height"
            type="number"
            value={height}
            placeholder="Enter Height in Cms"
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="weight">Weight</label>
          <input
            id="weight"
            type="number"
            value={weight}
            placeholder="Enter Weight in Kgs"
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <button type="submit">Submit</button>
        <button type="button" onClick={clear}>
          Clear
        </button>

        {resdisp && (
          <div>
            <h2>Your BMI: {bmi}</h2>
            <h2>Your weight status: {msg}</h2>
          </div>
        )}
      </form>
    </>
  );
}

export default App;
