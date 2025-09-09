// обычная функция - function declaration
// function expression
// arrow function
// hosting - поднятие кода

// function greet(name, age) {
// 	return ` Hello, ${name} my age ${age} `
// }

// console.log(greet('Adilet', 15))

// // ' ', " ", ` `.

// const how = function (name) {
// 	return `Hello, ${name}`
// }

// console.log(how('Alibek'))

// const arr = (name, age) => {
// 	return `My age, ${age} ${name}`
// }

// console.log(arr(32, 'Nazi'))

// function isEven(num) {
// 	if (num % 2 === 0) {
// 		return `${num} это четное число`
// 	} else {
// 		return `${num} 'это не четное число`
// 	}
// }

// const even = parseInt(prompt('Сан жаз'))
// alert(isEven(even))
// console.log(isEven(even))

prompt('введи пароль')

// const sumNum = prompt('сан жаз')
// const sumNum2 = prompt('сан жаз')

const sumNum = (num, num2) => {
	return alert(num + num2)
}

const number = +prompt('сан жаз')
const number2 = +prompt('сан жаз')
sumNum(number, number2)

// 12345
