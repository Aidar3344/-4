let secretBox = 7;
let number;

while (number != secretBox) {
    number = Number(prompt("Угадайте число:"));

    if (number != secretBox) {
        alert("Не угадал! Попробуй еще раз");
    }
}

alert("Поздравляем! Вы угадали!");






let start = Number(prompt("С какого числа начать отсчёт?"));

for (let i = start; i >= 1; i--) {
    console.log(i);
}

console.log("0! Поехали! 🚀");
