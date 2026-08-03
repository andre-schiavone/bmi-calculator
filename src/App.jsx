import { useState } from 'react'
import { data } from "./data/data"
import BmiCalc from './components/BmiCalc'
import BmiTable from './components/BmiTable'
import './App.css'

function App() {

  const [bmi, setBmi] = useState(false);
  const [info, setInfo] = useState("");
  const [infoClass, setInfoClass] = useState("");

  const calculateBmi = (height, weight, unit) => {
    const parsedHeight = Number(height.replace(",", "."));
    const parsedWeight = Number(weight.replace(",", "."));

    if (!parsedHeight || !parsedWeight) {
      alert("Fill in all fields.");
      return;
    }

    let result = 0;
    unit === "metric" ? result = parsedWeight / (parsedHeight ** 2) : result = (parsedWeight / parsedHeight ** 2) * 703;


    const classification = data.find(item =>
      result >= item.min && result <= item.max
    );

    if (!classification) {
      alert("Invalid BMI.");
      return;
    }

    setBmi(result);
    setInfo(classification.info);
    setInfoClass(classification.infoClass);
  }

  const resetCalc = () => {
    setBmi(false);
    setInfo("");
    setInfoClass("");
  }

  return (
    <div className='container'>
      {
        !bmi ? (
          <BmiCalc calculateBmi={calculateBmi} />
        ) : (
          <BmiTable data={data} bmi={bmi} info={info} infoClass={infoClass} resetCalc={resetCalc} />
        )
      }
    </div>
  )
}

export default App
