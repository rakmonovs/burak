// TASK M: 

// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va 
// array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib,
//  hosil bolgan objectlarni array ichida qaytarsin.

// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];


function getSquareNumbers(numbers: number[]) {
	return numbers.map((number) => ({
		number: number,
		square: number * number,
	})); 
}
console.log(getSquareNumbers([1, 2, 3]));


// getSquareNumbers — funksiyaning nomi.
// numbers: number[] — funksiyaga raqamlar arrayi beriladi.
// map() — arraydagi har bir raqamni bittadan ko‘rib chiqyapti...
// Har bir raqam uchun object yaratilyabdi : number ichida raqamning o‘zi yozilyapti va uning  square ichida esa kvadrati yoziladi.
// Oxirida shu objectlar yangi array bo‘lib qaytyapti /\/\/\


console.log("HELLO WORLD");