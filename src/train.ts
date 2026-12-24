// TASK N:

// Shunday function yozing, u string qabul qilsin va
//  string palindrom yani togri oqilganda ham, 
// orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.
// MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

// So‘zni oldindan va orqadan o‘qiganda bir xilmi, shuni tekshiradigan funksiya.
function palindromCheck(word: string): boolean { // word — tekshiriladigan matn; boolean — true yoki false natija.
	const letters = word.split(""); // So‘zni alohida harflarga ajratib array qiladi.
	const reversedLetters = letters.reverse(); // Harflar tartibini teskari qiladi.
	const reversedWord = reversedLetters.join(""); // Harflarni qayta bitta so‘zga birlashtiradi.
	return word === reversedWord; // Asl va teskari so‘z teng bo‘lsa true, bo‘lmasa false qaytaradi.
}

console.log(palindromCheck("dad")); // Funksiyani "dad" bilan tekshiradi; natijani terminalga chiqaradi: true.
console.log(palindromCheck("son")); // Funksiyani "son" bilan tekshiradi; natijani terminalga chiqaradi: false.

// TASK M: 

// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va 
// array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib,
//  hosil bolgan objectlarni array ichida qaytarsin.

// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];


// function getSquareNumbers(numbers: number[]) {
// 	return numbers.map((number) => ({
// 		number: number,
// 		square: number * number,
// 	})); 
// }
// console.log(getSquareNumbers([1, 2, 3]));


// getSquareNumbers — funksiyaning nomi.
// numbers: number[] — funksiyaga raqamlar arrayi beriladi.
// map() — arraydagi har bir raqamni bittadan ko‘rib chiqyapti...
// Har bir raqam uchun object yaratilyabdi : number ichida raqamning o‘zi yozilyapti va uning  square ichida esa kvadrati yoziladi.
// Oxirida shu objectlar yangi array bo‘lib qaytyapti /\/\/\


console.log("HELLO WORLD");