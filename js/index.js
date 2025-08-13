const formElement = document.getElementById('imcForm');
const nameElement = document.getElementById('name');
const heightElement = document.getElementById('height');
const weightElement = document.getElementById('weight');
const buttonElement = document.getElementById('button-calc');
const resultElement = document.getElementById('result');

formElement.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = nameElement.value.trim();
    const height = parseFloat(heightElement.value);
    const weight = parseFloat(weightElement.value);

    if (!name || isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
        resultElement.textContent = 'Preencha todos os campos corretamente!';
        return;
    }

    const imc = weight / (height * height);
    let classification = '';

    if (imc < 18.5) {
        classification = 'Abaixo do peso';
    } else if (imc < 25) {
        classification = 'Peso normal';
    } else if (imc < 30) {
        classification = 'Sobrepeso';
    } else {
        classification = 'Obesidade';
    }

    resultElement.innerHTML = `
        <strong>${name}</strong>, seu IMC é <strong>${imc.toFixed(2)}</strong>.<br>
        Classificação: <strong>${classification}</strong>
    `;
});