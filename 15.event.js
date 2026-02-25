//16event loop
//javascript = single tread i.e it will do only one task.
//event loop= javascript single tread bhaya  pani async kasari handle gareko? i.e by the help of event loop.java

//16.1 Js Engine
//16.1.1 Call stack //note:wait nai gardaina run bhai halcha. yauta time ma yauta mattra run huncha . so blocking bhancha
//js order =last in first out

//16.1.3 Event Loop

//web apis=> timers,fetch ,location,storage.
//libUv// node js

const add = (a, b) => {
  console.log(a + b); //15
  const c = () => {
    console.log("c");
  };
  c();
};
add(12, 3);
add(12, 3); //output: 15 /n c /n 15 /n c

setTimeout(() => {
  console.log("set time out");
}, 2000);
console.log("end");
//note: callstack le wait nai gardaina. but settimeout le 2 sec wait garnu parcha. yo sabai web apis ko timer le garcha

// //last in first out
//queue= first in first out
//16.1.2 Task queue/ Callback queue
//16.1.2.1 )2 types = microtask queue and macrotask queue

//micro=first microtask is done.promise, async await
//macro= after microtask ,macro start. timer ko call back

// fetch("")
//   .then(() => {})
//   .catch(() => {});

//node.js event loop phases
//1.timers=setTimeout, setInterval
//2. pending callbacks=system level , tcp err, err callback, does internally
//3. idle /prepare phase=node interval
//4.poll phase=>file system,incoming i/o,req, res
//5.Check phase=> setImmediate
//6. Close callbacks.=>closing callbacks

// setTimeOUT(()=>{},0),  setimmediate(()={})//note :same. immedite will be first

// console.log("1");
// setTimeout(() => {
//   console.log("timer");
// }, 2000);
// Promise.resolve().then(() => {
//   console.log("3");
//   setTimeout(() => {
//     console.log(4);
//   }, 1000);
// });
// Process.nexTick(() => {
//   console.log("next");
// });
// console.log("2");
