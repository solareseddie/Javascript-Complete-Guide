const randomNumber = Math.random(); // produces random number between 0 (including) and 1 (excluding)

if (randomNumber > 0.7) {
    alert(`Random number ${randomNumber} is greater than 0.7!`);
}

const arrayNum = [1, 2, 3, 4, 5];

for (const num of arrayNum) {
    console.log(num);
}

for (let i = 0; i < arrayNum.length; i++) {
    console.log(arrayNum[arrayNum.length - i - 1]);
}

const newRandomNumber = Math.random(); 

if (randomNumber > 0.7 && newRandomNumber > 0.7) {
    alert(`Random numbers ${randomNumber} and ${newRandomNumber} are both greater than 0.7!`);
} else if (randomNumber <= 0.2 || newRandomNumber <= 0.2) {
    alert(`Either ${randomNumber} or ${newRandomNumber} is less than 0.2!`);
}