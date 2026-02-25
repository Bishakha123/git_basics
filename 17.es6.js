//17. ECMA Script [European Computer Manufacturers Association]
//use= provide standard to javascript for different browsers.

//17.1 History
//first appeared                         1997
//First edition                          1997 June
//ES6(6th edition)or ECMA Script2015     2015
//ES11(11th edition)                     2020 June

//1. let ,const//block scope
//2. template literal  ``
//3. Array Function // disadv=afno this hudaina //this chaheeyo function defination nai use garcha
//4. Default parameter//
//5. Promise
//6. async await //2017 update //use =error handle garna sajilo hun thiyo.
//7. class //
//8. import/export
//9. spread & rest operator [...]

//9.1 spread [...]=>expand  => objecgt /array copy garnu paryo bhanne use garcha

// const user = { name: "Bishakha", phone: "9840000001" };
// let bishakha = {
//   email: "aa@gmail.com",
//   user: user,
// };
// console.log(bishakha);
//output
// {
//   email: 'aa@gmail.com',
//   user: { name: 'Bishakha', phone: '9840000001' }
// }

// const user = { name: "Bishakha", phone: "9840000001" };
// let bishakha = {
//   email: "aa@gmail.com",
//   ...user,
// };
// console.log(bishakha); //output { email: 'aa@gmail.com', name: 'Bishakha', phone: '9840000001' }

// let newUser = user;
// newUser.name = "abc";
// console.log(newUser);
// console.log(user); //dubai change bhayo
//output
// { name: 'abc', phone: '9840000001' }
// { name: 'abc', phone: '9840000001' }

// let newUser = { ...user };
// newUser.name = "abc";
// console.log(newUser);
// console.log(user); //different name bhayo
//output
// { name: 'abc', phone: '9840000001' }
// { name: 'Bishakha', phone: '9840000001' }

// const user = { name: "Bishakha", phone: "9840000001" };
// let bishakha = {
//   email: "aa@gmail.com",
//   ...user,
// };

// const user2 = { email: "aa@gmail.com" };

// let newUser = { ...user, ...user2 };
// newUser.name = "abc";
// console.log(newUser);
// console.log(user);

//array
// let numbers = [1, 2, 3, 4, 5];
// let newArr = numbers;
// newArr.push(34, 54);
// console.log(numbers, newArr);

// let numbers = [1, 2, 3, 4, 5];
// let newArr = [...numbers];
// newArr.push(34, 54);
// console.log(numbers, newArr);
// const arr = [...numbers, ...newArr];
// console.log(arr);

// const user3 = [
//   { name: "Bishakha", age: 21 },
//   { name: "Anish", age: 25 },
// ];

// const user4 = [{ email: "bishakha@gmail.com" }, { email: "anish@gmail.com" }];

// let newUser5 = { ...user3, ...user4 };
// newUser
//9.2 rest operator [...]

// const add = (a, b) => {
//   return a + b;
// };

// console.log(add(1, 2));

// const add = (numbers) => {
//   return numbers.reduce((acc, numbers) => {
//     return (acc += numbers);
//   });
// };

// console.log("sum", add(12, 3, 4));

// const add = (...numbers) => {
//   console.log(numbers);
//   return numbers.reduce((acc, numbers) => {
//     return (acc += numbers);
//   });
// };

// console.log("sum", add(12, 3, 4));

//17.2 Destructuring

const obj = {
  name: "Bishakha",
  phone: "9840000001",
};
// // let name = obj.name;
// // let phone = obj.phone;

// let { name, phone } = obj;
// console.log(name, phone);

// let { name, phone } = obj;
// let { name: userName, email, ...rest } = newUser;
// console.log(rest);
// console.log(userName, phone);

// const func = (obj) => {
//   console.log(obj.name, obj.email);
// };
// func({ name: "Bishakha", email: "aa@gmail.com" });

// const func = ({ name, email }) => {
//   console.log(name, email);
// };
// func({ name: "Bishakha", email: "aa@gmail.com" });
// //output Bishakha aa@gmail.com

const array = [23, 4, 5];
let [a, ...other] = array;
console.log(a, other);

//17.3 Enhanced object literal
let name = "Bishakha";
let password = "123456789";
let email = "aa@gmail.com";

let newObj = {
  name: name,
  email, //note: same name bhayo bhanne lekhirakhnu parena email:email yeslai nai enhanced object literal bhancha.
  password: password,
};

//git =version control system.
//github= code rakhne. complete history rakhne
//
