import { useState } from "react"
import styles from "./BmiCalc.module.css"

function BmiCalc({ calculateBmi }) {

    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [unit, setUnit] = useState("metric");

    const handleInput = (e) => {

        const { name, value } = e.target;

        //accepts only numbers, period or comma
        let formatted = value.replace(/[^\d.,]/g, "");
        
        const parts = formatted.split(/[.,]/);

        if (parts.length > 2) {
            formatted = parts[0] + "," + parts.slice(1).join("");
        }

        if (name === "height") {
            setHeight(formatted)
        } else {
            setWeight(formatted)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        calculateBmi(height, weight, unit);
    }

    return (
        <div className="containerBox">
            <div className={styles.title}>
                <i className="bi bi-calculator-fill"></i><h2>BMI Calculator</h2>
            </div>
            <form className={styles.imcForm} onSubmit={handleSubmit}>
                <div className={styles.formInputs}>
                    <label className={styles.inputField}>
                        <span>Height:</span>
                        <input type="text" inputMode="decimal" name="height" value={height} onChange={handleInput} />
                        <span>{unit === "metric" ? "m" : "in"}</span>
                    </label>
                    <label className={styles.inputField}>
                        <span>Weight:</span>
                        <input type="text" inputMode="decimal" name="weight" value={weight} onChange={handleInput} />
                        <span>{unit === "metric" ? "kg" : "lbs"}</span>
                    </label>
                    <div className={styles.units}>
                        <h3>Unit system:</h3>
                        <label>
                            <input type="radio" name="system" value="metric" checked={unit === "metric"} onChange={(e) => setUnit(e.target.value)} />
                            <span>Metric: meters (m), kilograms (kg)</span>
                        </label>
                        <label>
                            <input type="radio" name="system" value="imperial" checked={unit === "imperial"} onChange={(e) => setUnit(e.target.value)} />
                            <span>Imperial: inches (in), pounds (lbs)</span>
                        </label>
                    </div>
                    <button type="submit" className="btn">Submit</button>
                </div>
            </form>
        </div>
    )
}

export default BmiCalc