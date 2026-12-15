// class Atm{---Encapsulation method  
//     #pin

//     constructor(username,initaialpin){
//        this.username=username;
//        this.#pin=initaialpin;
//     }
//     con(oldpin,newpin){
//         if(oldpin===this.#pin){
//             this.#pin=newpin
//             console.log("pin has changed")
//         }
//         else{
//             console.log("your pin is incorrect")
//         }
//     }
// }

// const myatm= new Atm("arun",1234)
// myatm.con(1234, 5678);
// myatm.con(2345,1234)

// class CoffeeMachine {
//   // User-ku theriya vendiya simple button (Public Method)
//   makeCoffee() {
//     this.#boilWater();
//     this.#mixPowder();
//     console.log("☕ Coffee Ready! Enjoy!");
//   }

//   // Ulla nadakkura complex process (Private Methods - '#' pottu hide panrom)
//   #boilWater() {
//     console.log("...Water 100°C-la heat aagudhu...");
//   }

//   #mixPowder() {
//     console.log("...Coffee powder & milk mix aagudhu...");
//   }
// }

// const myMachine = new CoffeeMachine();
// myMachine.makeCoffee();


// class Tea{
//     maketea(){
//         this.#boilwater();
//         this.#boilfilter();
//         console.log("teaa is ready")
//     }
//     #boilwater(){
//         console.log("water is boling into 100 degree");
//     }
//     #boilfilter(){
//         console.log("filter the wayer and add the tea powder");
//     }

    
// }
// const myTea = new Tea();
// myTea.maketea();


// 1. PARENT CLASS (Base for Inheritance)
// class User {
//   #wallet = 0; // ENCAPSULATION: Private wallet balance

//   constructor(name) {
//     this.name = name;
//   }

//   addMoney(amount) {
//     if (amount > 0) this.#wallet += amount;
//   }

//   // ABSTRACTION: Simple button for user, complex steps hidden inside
//   placeOrder() {
//     this.#findDriver();
//     this.#notifyRestaurant();
//     console.log(`✅ Order placed for ${this.name}!`);
//   }

//   #findDriver() { console.log("...Searching nearby rider..."); }
//   #notifyRestaurant() { console.log("...Sending order to kitchen..."); }

//   // POLYMORPHISM (Default behavior)
//   getDeliveryCharge() {
//     return 40;
//   }
// }

// // 2. CHILD CLASS (INHERITANCE using 'extends')
// class GoldMember extends User {
//   // POLYMORPHISM: Same method name, aana Gold member-ku vera logic!
//   getDeliveryCharge() {
//     return 0; // Free delivery!
//   }
// }

// // --- Real-Time Execution ---
// const normalUser = new User("Karthik");
// normalUser.placeOrder();
// console.log("Delivery Fee:", normalUser.getDeliveryCharge()); // Output: 40

// const vipUser = new GoldMember("Arun");
// vipUser.placeOrder(); // Inherited from User!
// console.log("Delivery Fee:", vipUser.getDeliveryCharge());    // Output: 0 (Polymorphism!)

// console.log("1. App Opened");

// // Asynchronous code (Background-la 2 seconds wait pannum, matha code-ah block pannadhu)
// setTimeout(() => {
//   console.log("2. Data loaded from server! (After 2 sec)");
// }, 2000);

// console.log("3. Showing Homepage UI");


// setTimeout(()=>console.log("hello"),4000);

//  setInterval(() => {
//       document.getElementById("clock").innerText = new Date().toLocaleTimeString();
//     }, 1000);

// EXCEPTIONAL HANDLING

// try{
//     num=prompt("enter the Number")
//     if (isNaN(num))
//         throw "enter please valid number"
//     console.log(num*2)
// }

// catch(e){
//     console.log(e)
// }


// let jason1=123
// console.log(jason1)

// let jason2=`[{
//     "brand":"apple",
//     "price":1233
// }]`

// let parsed=JSON.parse(jason2)
// console.log(parsed)
// console.log(JSON.stringify(parsed))

// fetch("https://pokeapi.co/api/v2/pokemon/864")
// .then(Response=>Response.json())
// .then(data=>console.log(data))

// .catch(error=>console.log(error));