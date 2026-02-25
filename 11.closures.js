// 11 Closure
// closure=parent function execute bhaisakeko child le parent ko scope acess garna milcha

const add = (a, b) => {
  return a + b;
};

add(12, 3); //5 //yo execute bhai sake pachi a,b ko value distroy huncha
add(120, 30); //150
add(12, 3);
add(12, 3);

console.log("Closure");
const parent = () => {
  let x = "parent var";
  const child = () => {
    console.log(x);
  };

  //child
  return child;
};
const child = parent();
child(); //output= parent var

console.log("Closure 2");
let count = 0;
const updateCount = () => {
  console.log(count);
  count++;
};

updateCount(); //0
updateCount(); //1
updateCount(); //2
count = 10;
updateCount(); //10
updateCount(); //11

// const createCounter = (intialCount = 0) => {
//   let count = intialCount;
//   // const increment=()=>
//   // {
//   //     count++;
//   //     console.log(count);
//   // }
//   // const reset=()=>{
//   //     count=intialCount;
//   //     console.log(count);
//   // }
//   // return {
//   //     increment,//Or, increment: increment// key ra value same bhayo bhanne shortcut lekhna milcha
//   //     reset:reset
//   // };

//   return {
//     increment: () => {
//       count++;
//       console.log(count);
//     },
//     reset: () => {
//       count = intialCount;
//       console.log(count);
//     },
//   };
// };

// const counter = createCounter();
// counter.increment();
// counter.increment();
// counter.increment();
// counter.reset();
// counter.increment();
// counter.increment();
// counter.increment();
// counter.increment();

// // const createCounter=()=>{
// //     let count=0;
// //     const updateCount=()=>{
// //         console.log(count);
// //         count++;
// //     };
// //     return updateCount;
// // };

// // //closure
// // const counter=createCounter();
// // const counter1=createCounter();
// // counter();//0
// // counter();//1
// // counter1();//0
// // counter1();//1
// // counter();//2
// // counter();//3
// // counter();

// //initial count arg,increment function, reset=0

// // const createCounter2=()=>{
// //     let count=0;
// //     const updateCount=()=>{
// //         console.log(count);
// //         count++;
// //     };
// //     return updateCount;
// // };

// //Question :todo
// //createAccount (name,initial_amt) return withdraw, deposit,inquiry ,getDetails
// //withdraw if else garera amount bhanda badi garna bhayana. deposit pani -ve hunu paryo
// //
//TODO Q. createAccount(name, initial_amnt), return => withdraw, deposit, inquiry, getDetails

const createAccount = (initial_name = "John Doe", initial_amnt = 5000) => {
  const name = initial_name;
  let amnt = initial_amnt;

  const withdraw = (withdraw_amnt) => {
    if (withdraw_amnt > amnt || withdraw_amnt <= 0) {
      console.log("wrong amount entered");
      return;
    }
    amnt -= withdraw_amnt;
    console.log("your current balance:", amnt);
  };

  const deposit = (deposit_amnt) => {
    if (deposit_amnt <= 0) {
      console.log("wrong amount entered");
      return;
    }
    amnt += deposit_amnt;
    console.log("your current balance:", amnt);
  };

  const inquiry = () => {
    console.log("your current balance:", amnt);
  };

  const getDetails = () => {
    console.log("Name:", name);
    console.log("current balance:", amnt);
  };

  return {
    withdraw,
    deposit,
    inquiry,
    getDetails,
  };
};

const user1 = createAccount("Dipak", 10000);
user1.getDetails();
user1.withdraw(1000);
user1.deposit(2000);
user1.inquiry();
user1.getDetails();
