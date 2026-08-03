import styles from "./BmiTable.module.css"

function BmiTable({data, bmi, info, infoClass, resetCalc}) {
  return (
    <div className="containerBox">
      <p className={styles.bmiResult}>Your BMI: <span className={infoClass}>{bmi.toFixed(1)}</span></p>
      <p className={styles.bmiInfo}>Category: <span className={infoClass}>{info}</span></p>
      <h3>Check other categories below:</h3>
      <div className={styles.bmiTable}>
        <div className={styles.tableHeader}>
          <h4>BMI</h4>
          <h4>Category</h4>
          <h4>Obesity</h4>
        </div>
        {
          data.map((item) => (
            <div className={styles.tableData} key={item.info}>
              <p>{item.classification}</p>
              <p>{item.info}</p>
              <p>{item.obesity}</p>
            </div>
          ))
        }
        <button className="btn" onClick={resetCalc}>Return</button>
      </div>
    </div>
  )
}

export default BmiTable