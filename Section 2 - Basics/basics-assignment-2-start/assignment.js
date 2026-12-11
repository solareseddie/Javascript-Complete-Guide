const task3Element = document.getElementById('task-3');

function alertFunction() {
    alert('The first function ran!');
}

function alertName(name) {
    alert(name);
}

alertFunction();
alertName('Ket!');

task3Element.addEventListener('click', alertFunction);

function combinedString(str1, str2, str3) {
    return `${str1} + ${str2} + ${str3}`;
}

alert(combinedString('Ket', 'Weyl', 'Ichi'));