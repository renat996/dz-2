const scoreDisplay = document.getElementById('score');
const btnPlus = document.getElementById('increment');
const btnMinus = document.getElementById('decrement');

let count = 0;

btnPlus.addEventListener('click', () => {
    count++;
    scoreDisplay.textContent = count;
    scoreDisplay.className = 'green';
});

btnMinus.addEventListener('click', () => {
    if (count > 0) {
        count--;
        scoreDisplay.textContent = count;
        scoreDisplay.className = 'red'; 
    }
});


const area = document.getElementById('area');
const coordsText = document.getElementById('coords');

area.addEventListener('mousemove', (event) => {
    const x = event.offsetX;
    const y = event.offsetY;
    coordsText.textContent = `X: ${x}, Y: ${y}`;
});

const colorInput = document.getElementById('colorPicker');

colorInput.addEventListener('input', () => {
    document.body.style.backgroundColor = colorInput.value;
});
