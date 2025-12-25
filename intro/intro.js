console.log("i am an external js file");
console.log("suar");
// variable ke aage teen key word use kar sakte hai,var ,let,const
//var--> redeclered kar sakte hai,let--> isme ek baar hi deckair hota hai valur  change ho jati hai bas
//const--> ise change nahi kiya ja sakta
let myAge = 30;
console.log(myAge);

// java script dynamically typed hota hai---> matlab varibale ka pahle se type nahi batana padta hai ki int ,float kya hai kuch bhi store kar do baad me vo khud dekh leta hai
 let fullname = "shubham kumar";
console.log(fullname);


 //primitive data types:
 // 1.number
 //  2. string
 //  3.boolean
 //  4. null
 //  5. undefined
 //  6.bigint
//  7.symbol
 
// non primitive data types: obj(array,fn)


// obj kaise banate hai yaha
const student = {
    fullname: "rahul",
    age: 30,
    cgpa: 5.6,
    isPass: true,
};

console.log(student.age);
console.log(student["age"]);

// agar obj ke nadar ki koi value ko inc/dec karnaho to
student["age"] = student["age"] + 5;
console.log(student["age"]);
console.log(student.age);




const product = {
    title: "ball pen",
    rating: 4,
    offer: 5,
    price: 270,
};

console.log(product);


// const profile ={
//     username: "shubham",
//     posts: 195,
//     followers: 596,
//     following: 4,
//     isfollow:true,
// };

// console.log(profile);
// console.log(typeof profile["followers"]);



// operators****************************************




// 1.Arithmetic op--
// let a = 2;
// let b = 2;
// console.log("a+b =", a + b);
// console.log("a*b =", a * b);
// console.log("a**b =", a ** b);


//2. uniray op---
// a++;
// b--;
// ++a;
// --b;


// 3.assignment op---
 
// let c = 2;
// let d = 2;

// c += 4;
// console.log("c= ", c);


// 4.comparsion op---

// let a = 3;
// let b = 2;
// console.log("3==2 ", a == b);//true
// console.log("2>2 ", a>b);


// 5.logical op----

// let a = 1;
// let b = 2;
// let cond1 = a > b;
// let cond2 = a === 1;
// console.log("cond1&&cond2 = ", cond1 && cond2);

// console.log("cond1||cond2 = ", cond1 || cond2);
// console.log("3==2 ", !(a == b));




//***conditional statement  ---  #####################################################################################################################


// let age = 25;
// if (age > 18) {
//     console.log(eligible);
// }

// let mode = " dark";
// let color;
// if (mode === "dark") {
//     color = " black";

// } else if (mode === "blue") {
//     color = "blue";
// } else if (mode === "pink") {
//     color="pink";
// } else {
//     color = "white";
// }
// console.log(color);

// ternary op-----

// let age = 25;
// let result = age >18 ? " adult" : "not adult";
// console.log(result);

// switch st---


// ###################################################################
// Q-1
//  let num = prompt("enter a number");//input lene ka tarika
// if (num % 5 === 0) {
//       console.log(num,"is a multiple of 5")
// } else {
//     console.log(num, "is not multiple of 5");
// }
  



//   LOOPS   -   ##############################################################################


//1. FOR LOOP


// for (let i = 1; i <= 8; i++){
//     console.log(i);
// }



// 2.whilelooop


// let i =1;
// while (  i <= 7) {
//     console.log(" i am acha  admi");
//     i++;
// }

//3. do-while



// let i = 1;
// do {
//     console.log("cemvfff");
//     i++;
// } while (i < 17);


// 4.for-of loop---


// ye keval string aur array ke liye hota hai


// let str = " shubham";
// let size = 0;
// for (let i of str) {
//     console.log(i);
//     size++;
// }
// console.log("size =", size);



//5. for in loop----


// obj ke liye ye use hota hai

// const profile ={
//     username: "shubham",
//     posts: 195,
//     followers: 596,
//     following: 4,
//     isfollow:true,
// };
// for (let key in profile) {
//     console.log("key=",key,"value=",profile[key]);
// }



// Q--

// for (let i = 0; i <= 100; i++){
//     if (i % 2 === 0) {
//         console.log(i)
//     }
// }


// Q--

    // let gameNumber = 30;
    // let userNum = Number(prompt(" guess the number"));

    // while (userNum !== gameNumber) {
    //     userNum = Number(prompt("you entr the wrong number ,guess again"));
    // }
    // console.log("congratulation you entered the right number");


// STRINGS---###############################################
    
// let str = "shubbham kumar";
// console.log(str[3]);

 // template literals
// let specialString = `this is a temmplate literal`;
// console.log(specialString);
// console.log(typeof specialString);

 // example dekho q is tarah string bana rahe hai 
// let obj = {
//     item: "pen",
//     price: 10,
// };
 // console.log( " the cost of ", obj.item, "is" ,obj.price,"rupees");
// let output = `the cost of ${obj.item} is ${obj.price} rupees`;
// console.log(output);



// let str = "     shubbham kumar     ";

//    let newstr = str.toUpperCase();//
// console.log(str);
// console.log(newstr);

// or
//  str = str.toUpperCase();//
// console.log(str);

// console.log(str.trim());//ye aage  aur piche ke space hatata hai



// let str = "shubhammmmm";
// console.log(str.slice(2, 4));
// console.log(str.replace("shu", "guu"));
// console.log(str.charAt(5));


// Q---
            let fullName = prompt("enter your full name without spaces: ");

            let userName = "@" + fullName + fullName.length;

            console.log(userName);







