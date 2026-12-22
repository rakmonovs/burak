// TASK M: 

// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va 
// array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib,
//  hosil bolgan objectlarni array ichida qaytarsin.

// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];



// getSquareNumbers funksiyasi raqamlar arrayini qabul qiladi.
function getSquareNumbers(numbers: number[]) {
	// map arraydagi har bir raqamni navbatma-navbat oladi.
	return numbers.map((number) => ({
		// Har bir objectga asl raqamni number xususiyati qilib qo'shadi.
		number: number,
		// Raqamni o'ziga ko'paytirib, kvadratini square xususiyatiga yozadi.
		square: number * number,
	})); // Yaratilgan objectlar arrayini qaytaradi.
}
console.log(getSquareNumbers([1, 2, 3]));

// 

console.log("HELLO WORLD");