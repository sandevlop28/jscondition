// let temp = 12

// if (temp>12 && temp<15){
//     console.log("this is good temperature")
// }

// else{
//     console.log("it is bad condition")
// }
// if (temp>12 || temp<15){
//     console.log("this is good temperature")
// }

// else{
//     console.log("it is bad condition")
// }   


// let username = "";

// while(username==""||username ==null){
//     username=window.prompt(`please enter the name`)
// }

// console.log(username);
// for (let counter = 1; counter <= 5; counter++) {
//   console.log(counter);}


//   for (let counter =1000; counter>=999;counter<=999){
//     console.log(counter)
//   }

// let battery = 3;

// // Battery 0-kku mela irukkura varaikkum phone work aagum
// while (battery > 0) {
//     console.log(`Phone is ON. Battery: ${battery}%`);
//     battery--; // Ovvoru thadavaiyum battery kuraiyum
// }
// console.log("Phone Switched OFF");


// let hieght =150;
// let weight =50;
// let age = 15;

// if (age>=18){
//     console.log(`youre eligible`)
//     if (hieght>=50)
//         console.log("your are eliglne")
//     if (weight>=50)
//         console.log("yore re selected")
// }

// else{
//     console.log("sorrry your nor eligble")
// }
// let pc = `computer`;
// console.log(pc)

// let battery = 0;
// while (battery > 4) {
//   console.log("Phone on-la irukku");
//   battery--;
// }

// let batteryy = 1;
// while (batteryy > 0){
//   console.log("Phone is switched off");
//   battery--;
// }

// let balance = 1;

// while (balance >= 0) {
//     console.log("check the balance");
//     balance--;
// }

// // Loop mudinjadhum (balance < 0 aanadhum) idhu automatic-ah run aagum
// console.log("Insufficient balance!"); 

// let savedPin = "1234";
// let enteredPin;

// do {
//     // 1. First indha line kandippa run aagum (PIN kekkum)
//     enteredPin = prompt("Enter your 4-digit PIN:");

//     if (enteredPin !== savedPin) {
//         alert("Wrong PIN! Try again.");
//     }

// // 2. User potta PIN thappa irundha (True), thirumba mela poi PIN kekkum
// } while (enteredPin !== savedPin);

// // 3. Condition False aanadhum (Correct PIN pottadhum) loop mudinju idhu run aagum
// alert("Phone Unlocked!");

// price, qty = parameters
// function getBill(price, qty) {          // declaration
//   return price * qty;
// }
// const addTax = function (amount) {      // expression
//   return amount * 1.18;
// };
// const discount = (amount) => amount - 30;  // arrow


// console.log(getBill(500, 2)); // 1000
// console.log(discount(1000));

// 4. Arrays, objects and template strings

// const cart = [
//   { name: "Phone", price: 10000 },
//   { name: "Cover", price: 200 }
// ];

// console.log(cart[0].name);   // Phone
// console.log(cart.length);    // 2
// console.log(`${cart[1].name} price ₹${cart[1].price}`); // Cover price ₹200


// let priceusd= [20,30,40]
// let pricein=priceusd.map(i =>i*83)
// console.log(pricein)


// const profile=[{username:"san",age:23},
//     {username:"aravaind",age:34},
//     {username:"dio",age:44}
// ]

// const result =profile.map(x=>x.age)

// console.log(result)

// let username=[12,23,34,455]

// let account = username.filter(i=>i>100)

// console.log(account)


// let firstname = `Sta`
// let lastname =`lin`
// let live =`chennail`

// console.log(`${firstname+lastname} livess in ${live}`)

// let condition=[[1,2,3],[4,5,6,7]]
// console.log(condition[1 ][3])

// 2d Array

// let a =['a','b','c','d','e']
// a.push('f')
// console.log(a)


// a.pop('f')
// console.log(a)---for front

// a.shift('a')
// console.log(a)

// a.unshift('a')
// console.log(a)---for reverse

// a.splice(2,2)

// console.log(a)

//reverse
// array.reverse();
// console.log(array);

// //join - converts array to string
// let str = array.join();
// console.log(str);

// //split - converts string to array
// let str3 = "g,t,r,e";
// let arr3 = str3.split(",");
// console.log(arr3);

//concat and spread operator
// let firstArr =[1];
// let secondArr =[2];

// let joinedArr = [firstArr, secondArr];
// console.log(joinedArr);

// joinedArr = firstArr.concat(secondArr);
// console.log(joinedArr);

// let joined = [...firstArr, ...secondArr];
// console.log(joined);

// let arr =[5,8,10,7,9,11];

// arr.splice(3, 3, 17, 19, 111);
// arr.unshift(100);
// arr.splice(arr.length - 1, 0, 200);
// arr.push(1000);

// let middleIndex = Math.floor(arr.length / 2);
// arr.splice(middleIndex, 0, 0);

// console.log(arr);






  


