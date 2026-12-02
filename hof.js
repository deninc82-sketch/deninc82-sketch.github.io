'use strict';

// 1. Функція вищого порядку calculate()
function sum(n1, n2) {
    return n1 + n2;
}

function multiply(n1, n2) {
    return n1 * n2;
}

function calculate(operation, initialValue, numbers) {
    let result = initialValue;
    for (const number of numbers) {
        result = operation(result, number);
    }
    return result;
}

console.log('Сума:', calculate(sum, 0, [1, 2, 4]));          // => 7
console.log('Добуток:', calculate(multiply, 1, [1, 2, 4])); // => 8


// 2. Використання map() для масиву student_names
let student_names = ["Wick", "Malcolm", "Smith"];

student_names.map((name, index, array) => {
    console.log(`name: ${name} | index: ${index} | array:`, array);
    return name;
});


// 3. Розрахунок відсотків за допомогою map() для students_information
let students_information = [
    { "name": "Wick", "degree": 375 },
    { "name": "Malcolm", "degree": 405 },
    { "name": "Smith", "degree": 453 },
];

const maxDegree = 600;

const studentsWithPercentage = students_information.map(student => {
    return {
        ...student,
        percentage: (student.degree / maxDegree) * 100
    };
});

studentsWithPercentage.forEach(student => console.log(student));
