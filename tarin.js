// TASK L: 

// Shunday function yozing, u string qabul qilsin va 
// string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

function reverseSentence(sentence) {
	return sentence
		.replaceAll("!", "")
		.split(" ")
		.map(word => word.split("").reverse().join(""))
		.join(" ");
}
   console.log(reverseSentence(" HELLO WORLD!"));




/// Bu funksiya gapni qabul qiladi.
/// sentence — kiritilgan gap.
/// replaceAll("!", "") undov belgisini olib tashlaydi.
/// split(" ") gapni so'zlarga ajratadi.
/// map() har bir so'zni bittalab ko'rib chiqadi.
/// word — hozir ko'rib chiqilayotgan so'z.
/// split("") so'zni harflarga ajratadi.
/// reverse() harflarni teskari tartiblaydi.
/// join("") harflarni qayta birlashtiradi.
/// Natijada har bir so'z teskari bo'ladi.
/// join(" ") so'zlarni bo'shliq bilan birlashtiradi.
/// Funksiya tayyor gapni qaytaradi.
