// let price ={
//     prices:17300,
//     brand:'apple',
// buy:function(){
//     console.log("add to crad")
// }
// }


// price.buy()

// let prices=1800
// console.log(prices)

// let userdetails={
//     username:'abcd',
//     userpassword:1234,
//     usergmail:"sat@gmail.com",
// }

// console.log(userdetails.userpassword)
// let username="saravanan"

// console.log(username)


// loop

// let b = "breaking bad";

// for (let i = 1; i <= 5; i++) {
//     console.log(b);
// }

// i=10
// while(i>1){
//     console.log(i)
//     i--
// }

// let num;

// while (true) {
//     num = Number(prompt("enter the number"));
//     if (!isNaN(num)) {
//         break;
//     }
// }

// console.log("You entered:", num);

// skip the current iterration
// let i =1;
// for(i>1 ;i<10;i++){
//     if(i%3==0)
//         continue
//     console.log(i)
    
// }


// strictly  equality operator

// let p="1.2"

// if(p==="1.2"){
//     console.log("is is true")
// }
// else{
//     console.log("its not true")
// }

// if (p!=="1.2"){
//     console.log("correct")
// }
// else {
//     console.log("its is not")
// }

// fuction is resuable code once it writte we can use call function

// function sayhi(){
//     console.log("hello everyone")
//     console.log("hello everyone")
//     console.log("hello everyone")
// }

// sayhi()

// function add(x,y){
//     return(x+y)

// }


// console.log(add(2,5))

// function iseven(number){
//     if (number%2===0){
//         return true;
//     }
// }console.log(iseven(12));

// function egamil(mail) {
//     if (mail.includes("@")) {
//         return true;
//     } else {
//         return false;
//     }
// }

// function egamil(mail) {
//     return mail.includes("@");
// }

// console.log(egamil("addgmail.com")); 

// varibale scope local and global

// let x =1

// home();

// function home(){
//       console.log(x)
   
// }

// function home2(){
//     let x=3
    
// }

// arrow fuctions
// function goal(){
//     console.log("this is correct")
// }
// goal();

// const goal = () => {
//     console.log("this is correct");
// };

// goal();

// const textbtn = document.getElementById("textbtn");
// const textbtn2 = document.getElementById("textbtn2");
// const cell = document.getElementById("cell");
// const cell2 = document.getElementById("cell2");
// const buttonbtn = document.getElementById("buttonbtn");
// const resultbtn = document.getElementById("resultbtn");
// let temp;

// function convert() {

//     if (cell.checked) {
//         resultbtn.textContent = "the cell";
//     } 
//     else if (cell2.checked) {
//         resultbtn.textContent = "the cell2";
//     } 
//     else {
//         console.log("show error");
//     }
// }

// random password generator

// function generatePassword(length) {
//     const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//     const lowercase = "abcdefghijklmnopqrstuvwxyz";
//     const numbers = "0123456789";
//     const symbols = "!@#$%^&*()_+~|}{[]:;?><,./-=";

//     // Ellathaiyum ore string-ah sethukrom
//     const allChars = uppercase + lowercase + numbers + symbols;
//     let password = "";

//     for (let i = 0; i < length; i++) {
//         const randomIndex = Math.floor(Math.random() * allChars.length);
//         password += allChars[randomIndex];
//     }

//     return password;
// }

// // Function-a call panni 12-digit password generate panrom
// console.log(generatePassword(12));


// let username = prompt("whatsapp")


// let amount = 1000;
// console.log(`the amount is ${amount}`);


// function convert(){
//     let a =document.getElementById("textbtn")
    


// }

// let username = prompt("Enter your name", "santhosh");
// console.log(username);

// let age = prompt("enter your age ")
// console.log(`my age is ${age}`)


// function convert(){
// input=Number(document.getElementById("input").value);
// let cm =input*2
// result=document.getElementById("result");
// result.innerHTML=cm
// }

// function convertTemp() {
//   let celsiusInput = Number(document.getElementById("celsiusInput").value);
//   let fahrenheit = (celsiusInput * 9 / 5) + 32;
//   let tempResult = document.getElementById("tempResult");
//   tempResult.innerHTML = fahrenheit;
// }

// function contract(){
// input=Number(document.getElementById("input").value);
// let mag = input+Math.floor(Math.random() * 6);
// result=document.getElementById("result");
// result.innerHTML=mag;

// }


// let st="good choise yet"
// let st2="good choise yet"

// console.log(st+st2)

// console.log(st.slice(1)); 

// console.log(st2.replace("good","bad"))


// let name = "santhosh";
// let nov = name[Math.floor(Math.random() * name.length)];
// console.log(nov);

// ecma script --js implemante language ${}

// let add=[1,23,24];
// let add2=[4,5,6];
// let jointarr = add.concat(add2);
// console.log(jointarr)

// let arr=[5,8,10,7,9,11];
// arr.splice(0,5,7,9,11,17,19,111)

// console.log(arr)

// arr.unshift(0, 100);
// console.log(arr);

// arr.push(200);
// console.log(arr);

// let middle = Math.floor(arr.length / 2);

// console.log(middle)



// arr.splice(middle, 0, 999);

// console.log(arr); 

// function contract(){
// input=document.getElementById("input").value; 
// let max=input.length;
// result=document.getElementById("result");
//  result.innerHTML=max;

// }
// function contract() {
//   let text = Number(document.getElementById("text").value);
//   let max = text * 5;
//   let result = document.getElementById("result");
//   result.innerHTML = max;

//   let text2 = document.getElementById("text2");

//   if (text > 100) {
//     text2.innerHTML = "5% increase";
//   } else if (text > 50) {
//     text2.innerHTML = "it is free discount";
//   } else {
//     text2.innerHTML = "pay full amount";
//   }
// }

//  let button = document.getElementById("btn");

//     button.addEventListener("click", showCity);

//     function showCity() {
//       let selectedPlace = document.getElementById("city").value;
//       let result = document.getElementById("result");
      
//       result.innerHTML = selectedPlace;
//     }

// let a={
//     username:`name`,
//     usergmail:`@`,
//     userpassword:`8888`,
// }
// console.log(a.usergmail)
// a.usergmail=`@@`
// console.log(a.usergmail)

// a.usersimile=`😊`;
// console.log(a.usersimile)

// let gaming=[`ps5`,`xbox`,`pc`];
// let price=gaming.map(gaming=>gaming+"$1500");
// console.log(price); 










