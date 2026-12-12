const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware для разбора данных формы и подключения CSS из папки public
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Функция для подстановки результата в HTML-шаблон
function renderPage(res, resultHtml = '') {
    const htmlPath = path.join(__dirname, 'views', 'index.html');
    let html = fs.readFileSync(htmlPath, 'utf8');
    html = html.replace('{{RESULT}}', resultHtml);
    res.send(html);
}

// Маршрут GET / — отображение формы
app.get('/', (req, res) => {
    renderPage(res);
});

// Маршрут POST /calculate-bmi — валидация и расчет BMI
app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    // Серверная валидация: конечные числа строго больше 0
    if (
        !req.body.weight ||
        !req.body.height ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        const errorHtml = `<div class="result-box error">Invalid input: weight and height must be positive numbers.</div>`;
        res.status(400);
        return renderPage(res, errorHtml);
    }

    const bmi = weight / (height * height);
    const bmiRounded = bmi.toFixed(2);

    let category = '';
    let cssClass = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        cssClass = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
        cssClass = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        cssClass = 'overweight';
    } else {
        category = 'Obese';
        cssClass = 'obese';
    }

    const resultHtml = `
    <div class="result-box ${cssClass}">
      Your BMI is ${bmiRounded} (${category})
    </div>
  `;

    renderPage(res, resultHtml);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});