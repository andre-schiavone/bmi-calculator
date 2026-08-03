# BMI Calculator

A simple and responsive BMI (Body Mass Index) Calculator built with **React**. The application allows users to calculate their BMI using either the **Metric** (meters/kilograms) or **Imperial** (inches/pounds) measurement system and instantly displays the corresponding BMI category.

## Preview

<img width="1919" height="949" alt="image" src="https://github.com/user-attachments/assets/d7e267be-6446-4c06-86e0-89411cff9ae0" />
<img width="1919" height="952" alt="image" src="https://github.com/user-attachments/assets/e94e9542-b7e2-411a-a9cd-a2e1a5c9da5a" />
<img width="1918" height="949" alt="image" src="https://github.com/user-attachments/assets/16734652-4297-405c-9923-192d9cc0a18e" />


---

## Features

* Calculate BMI using the Metric or Imperial system
* Automatic BMI classification
* Displays a complete BMI reference table
* Input validation for numeric values
* Controlled form components using React state
* Switch between calculator and results screen
* Reset calculation and perform a new one
* Responsive and clean interface

---

## Technologies Used

* React
* JavaScript (ES6+)
* Vite
* CSS Modules
* Bootstrap Icons

---

## Concepts Practiced

This project was developed to practice several core React concepts, including:

* Functional Components
* Component Composition
* Props
* State Management with `useState`
* State Lifting
* Conditional Rendering
* Controlled Components
* Event Handling
* Array Methods (`find`, `map`)
* Form Validation
* CSS Modules

---

## Project Structure

```text
src/
│
├── components/
│   ├── BmiCalc.jsx
│   ├── BmiTable.jsx
│   ├── BmiCalc.module.css
│   └── BmiTable.module.css
│
├── data/
│   └── data.js
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/bmi-calculator.git
```

Navigate to the project folder:

```bash
cd bmi-calculator
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

## How It Works

1. Enter your height and weight.
2. Select the desired measurement system.
3. Click **Submit**.
4. The application calculates your BMI.
5. Your BMI category and the full BMI classification table are displayed.
6. Click **Return** to perform another calculation.

---

## Future Improvements

* Improve responsive layout
* Support feet/inches notation (e.g. 5'10")
* Enhanced input validation
* Dark/Light theme
* BMI history using Local Storage
* Unit conversion between Metric and Imperial

---

## License

This project is open source and available under the MIT License.
