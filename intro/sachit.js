// console.log("shubham");
// const pi = 3.4;
// console.log(pi);

// object ---------------------------------------------

// const product = {
//     title: "ball pen",
//     rating: 4,
//     offer: 5,
//     price: 270,
// };

// console.log(product);
// console.log(product.offer);
// console.log(product.price);
// console.log(product['price']);//aise bhi object ki value acces kar sakte hai

// // value change bhi kar sakte ho
// product.price = 300;
// console.log(product.price);

// delete product.offer;
// console.log(product);


// **autoboxing--> autometic conversion of primitive to object

// console.log('shubham hai kya hai kisi ko nahi pata khud  use bhi'.toUpperCase);

// // ** obeject shortcuts*****

// * destructuring

// const product = {
//     title: "ball pen",
//     rating: 4,
//     offer: 5,
//     price: 270,
// };
// let { title,offer } = product;
// console.log(title);
// console.log(price);


// ********************JSON--> isme jo obj ke key rahet hai vo bhi " " iske andar rahre hai

// let product = {
//     title: "ball pen",
//     rating: 4,
//     offer: 5,
//     price: 270,
// };
// console.log(typeof product);
// console.log(product);
// let str = JSON.stringify(product);
// console.log(typeof str );
// console.log(str);


// let newPrd = JSON.parse(str);
// console.log(typeof newPrd );
// console.log(newPrd);

// ********** local storage

// let product = {
//     title: "ball pen",
//     rating: 4,
//     offer: 5,
//     price: 270,
// };

// **permanantly save kr leti hai value ko

// localStorage.setItem('name', 'shubham');
// localStorage.setItem('roll nu', '24');

// **jaise humne uper abhi name kvale ko comment kar rakha hai lekin dobara agar sirf ke6y se acces karnme  ki koshish karnege to ho jayega

// console.log(localStorage.getItem('name'));

// ** ab object store karvayenge


// localStorage.setItem('product', JSON.stringify(product));
// console.log(localStorage.getItem('product'));

// ** ab hamara obj string me ho gaya ise agar ffir se obj me pana ho to

// let product2 = JSON.parse(localStorage.getItem('product'));
// console.log(product2);

// localStorage.removeItem('price');
// agar pura hi  remove karna hai to
// localStorage.clear();

// // *******************************arrays:--- ye bhi obj hi hota hai
//  diff data types yaha  ke array  me store ho sakte hai

// let array = [1, 3,8,2,4,7,'shubham', null, true, { likes: '1 million' }];
//  console.log(array);
//  console.log(array[4]);
// array.push(9);
// Array.unshift(10); ye pahle index pe add hoga
// Array.slice(1,4);
// console.log(array);
// console.log('popped  ' +  array.pop());
// console.log(array);
// array.splice(1, 2);
// console.log(array);
// console.log(array.toString());

// array.sort;
// console.log(array);

// // destructuring
// let [a, b, c, d, e] = array;
// console.log(a + " " + b + " " + c + " " + d + " " + e);// array ki value assign ho jjayegi

// *******loops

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

// for (let num = 1; num < 9; num++){
//     console.log(num);
// }


// ***** anonmous fn

// let sum = function (num1, num2) {
//     return num1 + num2;
// }
// console.log(sum(3, 4));


// *********** arrow fn

// let sum = (num1, num2) =>{
//     return num1 + num2;
// }
// console.log(sum(3, 4));


// **** jab single parameter ka hota hai to () ye bhi nahi lgate

// let square = num =>{
//     return num * num;
// }
// console.log(square(3));

// agar single line ka ho to {},aur return bhi na likho direcy likh do

// let square = num => num * num;

// console.log(square(3));



// ********************** set timeout &

// let alarm = function () {
//     console.log(`subha ho gayi uth jao.${new Date()}`);
// };
//  let timeid =setTimeout(alarm, 5000);
// console.log(`alarm set with timeid:${timeid}`);
// clearTimeout(timeid);

// ********set inetrval

// let inetrvalId = setInterval(alarm, 1000);
// setTimeout(() => clearInterval(inetrvalId), 5000);


// // ******* event listener--------
// let buttonelement = document.querySelector('#my-button');
// let behaviour = event => console.log('i am clicked');
// buttonelement.addEventListener('click', behaviour);

// let printDate = event => console.log(new Date());
// buttonelement.addEventListener('click', printDate);

// jab behaviour vale fn ko hatana ho

// buttonelement.removeEventListener('click', behaviour);



// ***********for each loop
// isme return karna matlan continue ki tarah kaam kare na ki break ki tarah


// let arr = [3, 4, 5, 6];
// arr.forEach(function (num) {
// console.log(num);
 // });
// arr.forEach( num=> console.log(num));

// **********array methods-
// let arr = [3, 3, 4, 5, 7, 8, 7, 6, 6, 4, 5, 6];
// let odds = arr.filter((num, index) => {
//     if (num % 2 == 1) {
//         return true;
//     } else {
//         return false;
//     }
// });
// console.log(odds);


// same chij jo uper likhi hai qki true false likne ki jarurat nahi condition khud de deta hai jo rahta hai
// let arr = [3, 4, 5, 7, 8, 7, 6, 6, 4, 5, 6];
// let odds = arr.filter(
//     (num, index) =>  num % 2 === 1
// );
// console.log(odds);


let arr = [1, 2, 3, 4, 5];
let square = arr.map(num => num * num);
console.log(square);










