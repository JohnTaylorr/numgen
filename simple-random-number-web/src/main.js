const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('numberRangeForm'); // ←IDを修正
    const resultDiv = document.getElementById('result');

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        
        const min = parseInt(document.getElementById('min').value);
        const max = parseInt(document.getElementById('max').value);

        if (!isNaN(min) && !isNaN(max) && min <= max) {
            const randomNumber = generateRandomNumber(min, max);
            resultDiv.textContent = `生成されたランダムな数値: ${randomNumber}`;
        } else {
            resultDiv.textContent = '無効な入力です。数値の範囲を正しく入力してください。';
        }
    });
});