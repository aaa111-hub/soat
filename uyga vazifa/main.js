// const oquvchi = {
//     login: 1234,
// password:1234,
// ism:"islom",
// familya:"turobov",
// gurux:2941,
// mashinangiz:"bmw m5",
// }


// console.log(oquvchi);

// const userLogin = +prompt("loginni kiriting")
// const userPassword = +prompt("Parolni kiritng") 

// if (userLogin === oquvchi.login && userPassword === oquvchi.password) {

// alert(`xush kelibsiz ${oquvchi.ism}   ${oquvchi.familya}`)

// } else{
//     alert("Login yoki Passwordni noto'g'ri kiritgansiz")
// }





























// let uy = prompt("Ismingizni kiriting:");


// let tozalanganIsm = uy.trim();

// if (tozalanganIsm.length > 0) {
//     console.log(tozalanganIsm.toUpperCase());
// } else {
//     console.log("Ism bo'sh bo'lishi mumkin emas!");
// }
















// let matn = "Sizning parolingiz: 9988";

// let startIndex = matn.indexOf(":") + 2;
// let parol = matn.slice(startIndex);

// console.log(parol);








// let ism = prompt("Ismingizni kiriting:");

// if (ism.includes("bek") || ism.includes("jon")) {
//     console.log("Sizning ismingizda hurmat ma'nosi bor");
// } else {
//     console.log("Oddiy va chiroyli ism");
// }







// let joy = prompt("Ismingizni kiriting:");

// let teskari = joy.split("").reverse().join("");

// console.log(teskari);









// let gap = prompt("Matn kiriting:");

// let tozalangan = gap
//     .replace("yomon", "***")
//     .replace("ahmoq", "***");

// console.log(tozalangan);









// let randomSon = Math.floor(Math.random() * 10) + 1;

// let foydalanuvchiSon = Number(prompt("1 dan 10 gacha son kiriting:"));

// if (foydalanuvchiSon === randomSon) {
//     console.log("Yutdingiz!");
// } else {
//     console.log("Yana urinib ko'ring. Kompyuter o'ylagan son:", randomSon);
// }










// let email = prompt("Email kiriting:");

// if (email.includes("@") && email.includes(".")) {
//     console.log("To'g'ri email");
// } else {
//     console.log("Xato email kiritildi");
// }









// let ism1 = prompt("1-ismni kiriting:");
// let ism2 = prompt("2-ismni kiriting:");

// let farq = Math.abs(ism1.length - ism2.length);

// if (ism1.length > ism2.length) {
//     console.log(`${ism1} ning ismi ${ism2} nikidan ${farq} ta harfga uzunroq`);
// } else if (ism2.length > ism1.length) {
//     console.log(`${ism2} ning ismi ${ism1} nikidan ${farq} ta harfga uzunroq`);
// } else {
//     console.log("Ikkala ism ham teng uzunlikda");
// }








// let soz = prompt("Ismingizni kichik harflarda kiriting:");

// let formatlangan =
//     soz.slice(0, 1).toUpperCase() +
//     soz.slice(1).toLowerCase();

// console.log(formatlangan);











// let tugilganYil = Number(prompt("Tug'ilgan yilingizni kiriting:"));

// let hozirgiYil = 2026;

// let yosh = hozirgiYil - tugilganYil;

// console.log("Sizning yoshingiz:", yosh);

// if (yosh >= 18) {
//     console.log("Xush kelibsiz");
// } else {
//     console.log("Kirish taqiqlanadi");
// }













// Bugun String metodlari haqida o'rganamiz.

// 1. length - string uzunligini qaytaradi

// const ism = "Mahmudjon";

// console.log(ism.length);

// 2. toUpperCase - stringni katta harflarga o'zgartiradi
// const ism = "Mahmudjon";

// console.log(ism.toUpperCase());

// 3. toLowerCase - stringni kichik harflarga o'zgartiradi
// const ism = "Mahmudjon";

// console.log(ism.toLowerCase());

// 4. trim - stringni chapdan va o'ngdan bo'shliqlarni olib tashlaydi
// const ism = "   Mahmudjon   ";

// console.log(ism.trim());

// 5. split - stringni arrayga aylantiradi
// const ism = "Mahmudjon";

// console.log(ism.split(""));



// 7. replace - stringni o'zgartirish
// const ism = "Mahmudjon";

// console.log(ism.replace("Mahmudjon" , "Sunnat"));

// 8) slice - stringni ajratish
// const ism = "Mahmudjon Chirigan Miyya bot";
// console.log(ism.slice(8,15));

// 9) indexOf - stringni indexini qaytaradi
// const ism = "sunnatbek";

// console.log(ism.indexOf("k"));

// 10) includes - stringni ichida borligini tekshiradi
// const ism = "sunnatbek";
// console.log(ism.includes("g"));


// const userName = prompt("Ismingizni kiriting");

// console.log(`${userName} ismingiz ${userName.length} ta harfdan iborat`);

















































// let robot = {
//   ismi: "robot",
//   modeli: "RX-2026",
//   vazifasi: "yordam berish"
// };

// console.log(`Salom, mening ismim ${robot.ismi}, men ${robot.vazifasi} uchun yaratilganman!`);

// console.log(robot);
















// let mashina = {
//   tezlik: 120,
//   rang: "Qora",
//   chiqqanYili: 2026,
// };

// if (mashina.tezlik > 300) {
//   console.log("Juda tez!");
// } else {
//   console.log("Sekinroq");
// }


// console.log(mashina);














// let taom = {
//   nomi: "Burger",
//   narxi: 25000,
// };

// let pul = prompt("Sizda qancha pul bor?");

// if (Number(pul) > taom.narxi) {
//   console.log("Yoqimli ishtaha!");
// } else {
//   console.log("Pul yetmadi");
// }






















// let kuchuk = {
//   vovillash: function() {
//     console.log("vov Salom xo'jayin");
//   }
// };

// kuchuk.vovillash();




























// let sumka = {
//   kitoblarSoni: 5,
//   ruchkaBor: true,
// };

// if (sumka.ruchkaBor) {
//   console.log("Darsga tayyorsiz");
// } else {
//   console.log("Ruchkangizni unutingizku");
// }
















// let hero = {
//   ism: "Ali",
//   kuch: 80,
//   yovuzNiyatli: false
// };

// hero.kuch = 100;
// hero.fly = true;

// console.log(hero);

















// let telefon = {
//   nomi: "iPhone",
//   xotirasi: 128,
//   rangi: "Oq"
// };

// let yangiRang = prompt("Telefon uchun yangi rang kiriting:");
// telefon.rangi = yangiRang;

// console.log(telefon);
















// let sehrgar = {
//   sehrlar: ["uchish", "ko'rinmas bo'lish", "olov chiqarish"]
// };

// console.log(sehrgar.sehrlar[1]);

















// let uy = {
//   qavatlarSoni: 2,
//   xonalarSoni: 4,
//   manzil: "Toshkent"
// };

// uy.xonalarSoni++;

// console.log(uy);












// let mushuk = {
//   ochlik: true
// };

// if (mushuk.ochlik) {
//   console.log("Mushuk sichqonni quvlayapti");
// } else {
//   console.log("Mushuk uxlab yotibdi");
// }



















// push
// pop
// shift
// unshift 



// const yangismla = ismlar.push("Islom");
// const yangisml = ismlar.pop();
// const yangiIsm = ismlar.unshift("islom")



























// const ismlar = ["islom"  ,   "abdumomin"  ,  "maxmud"  ,   "shoxruh"];

// console.log(ismlar);











// const savol = confirm("Agar siz malumot olmoqchi bo'lsangin ha tugmasinin bosing \n agar malumo lomo qchi bo'lsangiz yo'q tugmasinin bosing")

// if(savol === true){
//     const usertext = prompt("enter yuor taxt")
//     ismlar.push(usertext);

//     console.log(ismlar);

// }else if(savol === false){
//     ismlar.pop();
//     console.log(ismlar);
// }else{
//     console.log("siz no'to'g'ri tanladingiz");

// }





















// const ism =  "sunnatbek";
// console.log(ism.split());
// // split = bu string ni Array ga aylantiradi


// const familya = ["sharipov"  ,  "baxtiyorov"];
// console.log(familya.join());
// // join = BU Arayni String ga aylantiradi








// const Sunnat = [

// {
// id:12345,
// ism:"Sunatbek",
// familya:"turobov",
// parol:994949,



// }
// ,
// {
// id:123456,
// ism:"Sunatbek",
// familya:"turobov",
// parol:909090,



// }
// ,
// {
// id:123457,
// ism:"Sunatbek",
// familya:"turobov",
// parol:909090,



// }
// ,
// {
// id:123458,
// ism:"Sunatbek",
// familya:"turobov",
// parol:909090,



// }
// ,
// {
// id:123459,
// ism:"Sunatbek",
// familya:"turobov",
// parol:909090,



// }





// ]



// const userLogin = +prompt("Login ning  giznin kiriting")
// const userParol = +prompt("Parolingizni kirnt")



// let  topilganOquvcho = false;
// students.array.forEach(oquvchi => {
//     if(oquvchi.Login === userLogin && oquvchi.parol === userParol)
//   {  topilganOquvcho = true;
//     alert(`Hush kelib siz ${oquvchi.ism}`);
//   }

// })

// if(!topilganOquvcho){
//     alert("Parol yoki Login noto'g'ro kiritgansiz");
// }










// let num1 = document.querySelector("#num1");
// let test = document.querySelector("#test");
// let num2 = document.querySelector("#num2");

// let answer = document.querySelector("#answer");

// let son1 = +prompt("Birinchi sonni kiriting");
// let son2 = +prompt("Ikkinchi sonni kiriting");
// let amal = prompt("Amalni tanlang: 1) +  2) -  3) * 4) /");

// num1.textContent = son1;
// num2.textContent = son2;

// if (amal == 1) {
//     test.textContent = "+";
//     answer.textContent = son1 + son2;
// } else if (amal == 2) {
//     test.textContent = "-";
//     answer.textContent = son1 - son2; 
// } else if (amal == 3) {
//     test.textContent = "*";
//     answer.textContent = son1 * son2;
// } else if (amal == 4) {
//     test.textContent = "/";
//     answer.textContent = son1 / son2;
// } else {
//     alert("Noto'g'ri amal tanlandi!");
// }












let timerId; 
let isRunning = false;

const clockDisplay = document.getElementById('clock');
const dayDisplay = document.getElementById('day-name');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');


const haftaKunlari = [
    "Yakshanba", "Dushanba", "Seshanba", 
    "Chorshanba", "Payshanba", "Juma", "Shanba"
];

function updateTime() {
    const now = new Date();
    

    let h = now.getHours().toString().padStart(2, '0');
    let m = now.getMinutes().toString().padStart(2, '0');
    let s = now.getSeconds().toString().padStart(2, '0');
    
 
    clockDisplay.textContent = `${h}:${m}:${s}`;
    dayDisplay.textContent = haftaKunlari[now.getDay()];
}


function startClock() {
    if (!isRunning) {
        isRunning = true;
        updateTime(); 
        timerId = setInterval(updateTime, 1000);
  
        startBtn.classList.add('opacity-50', 'cursor-not-allowed');
        stopBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    }
}


function stopClock() {
    if (isRunning) {
        isRunning = false;
        clearInterval(timerId);
        
        stopBtn.classList.add('opacity-50', 'cursor-not-allowed');
        startBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    }
}


startBtn.addEventListener('click', startClock);
stopBtn.addEventListener('click', stopClock);


startClock();















