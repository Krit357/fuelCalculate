import { useState } from "react";
import "./App.css";

function App() {
  const [originalValue, setOriginalValue] = useState("");
  const [mainValue, setMainValue] = useState(0);
  const [eightyPercent, setEightyPercent] = useState(0);
  const [sixtyPercent, setSixtyPercent] = useState(0);
  const [fourtyPercent, setFourtyPercent] = useState(0);
  const [twentyPercent, setTwentyPercent] = useState(0);
  const [originalFuelValue, setOriginalFuelValue] = useState("");
  const [eightyFuelValue, setEightyFuelValue] = useState(0);
  const [sixtyFuelValue, setSixtyFuelValue] = useState(0);
  const [fourtyFuelValue, setFourtyFuelValue] = useState(0);
  const [twentyFuelValue, setTwentyFuelValue] = useState(0);

  const [current, setCurrent] = useState("");
  const [percent, setPercent] = useState("");

  const convertBtn = (e) => {
    e.preventDefault();
    if (setOriginalValue === "" || isNaN(originalValue) || originalValue <= 0)
      return setOriginalValue("");
    setMainValue(originalValue);
    setEightyPercent(originalValue * 0.8);
    setSixtyPercent(originalValue * 0.6);
    setFourtyPercent(originalValue * 0.4);
    setTwentyPercent(originalValue * 0.2);

    if (
      setOriginalFuelValue === "" ||
      isNaN(originalFuelValue) ||
      originalFuelValue <= 0
    )
      return setOriginalFuelValue("");

    setEightyFuelValue(originalFuelValue * 0.8);
    setSixtyFuelValue(originalFuelValue * 0.6);
    setFourtyFuelValue(originalFuelValue * 0.4);
    setTwentyFuelValue(originalFuelValue * 0.2);

    if (originalValue > 0 && current >= 0) {
      const calculate = (current / originalValue) * 100;
      const result = 100 - calculate;
      setPercent(result.toFixed(0));
    } else {
      setPercent("");
    }
  };

  return (
    <div>
      <form>
        <div>
          <label>ค่าไฟฟ้าศุงสุด:</label>
          <input
            type="string"
            value={originalValue.trim()}
            onChange={(e) => setOriginalValue(e.target.value)}
          />
        </div>

        <div>
          <label>ขนาดถังน้ำมัน:</label>
          <input
            type="string"
            value={originalFuelValue}
            onChange={(e) => setOriginalFuelValue(e.target.value)}
          />
        </div>

        <input
          type="number"
          disabled
          placeholder="ค่าไฟฟ้าสูงสุด"
          value={originalValue.trim()}
          onChange={(e) => setOriginalValue(e.target.value)}
        />
        <input
          type="number"
          placeholder="ค่าไฟฟ้าที่ใช้ปัจจุบัน"
          value={current}
          onChange={(e) => setCurrent(e.target.value)}
        />

        <button type="button" onClick={convertBtn}>
          Convert
        </button>
      </form>
      <div className="result">
        <div>
          <h2>OriginalValue:{mainValue}</h2>
          <div>20%: {eightyPercent.toFixed(0)}</div>
          <div>40%: {sixtyPercent.toFixed(0)}</div>
          <div>60%: {fourtyPercent.toFixed(0)}</div>
          <div>80%: {twentyPercent.toFixed(0)}</div>
        </div>

        <div>
          <h2>FuelValue:{mainValue}</h2>
          <div>20%: {twentyFuelValue.toFixed(0)}</div>
          <div>40%: {fourtyFuelValue.toFixed(0)}</div>
          <div>60%: {sixtyFuelValue.toFixed(0)}</div>
          <div>80%: {eightyFuelValue.toFixed(0)}</div>
        </div>

        <p>เปอร์เซ็นน้ำมันที่เลือก: {percent}%</p>
        <p>
          ขนาดถังน้ำมันที่แปลง {Math.floor(originalFuelValue * (percent / 100))}
        </p>
      </div>
    </div>
  );
}

export default App;
