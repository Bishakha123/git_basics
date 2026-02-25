// //ctrl +c to shop the terminal
// // //13 async
// //13.1 sync=blocking
// //runs tasks sequentially, blocking further actions until the current task finishes.

// console.log("sync example");
// const add = (a, b) => {
//   console.log(a + b);
// };
// console.log("start"); //start
// add(10, 5); //15
// console.log("processing"); //processing
// console.log("end"); //end

// //13.2 async= non blocking
// //run independently, allowing other operations to continue while waiting for a task to complete

// //13.3 setTimeout
// // setTimeout(callback,timeout)
// //use for= add delay or scheduling the execution of a specific function after a certain period.

// console.log("setTimeout");
// console.log("start");
// const timerId = setTimeout(() => {
//   console.log("processing");
// }, 1000);
// console.log("end");

// console.log("setTimeout with argument");
// console.log("start");
// const timerId2 = setTimeout(
//   (name, email, age) => {
//     console.log(name, email, age);
//     console.log("processing");
//   },
//   1000,
//   "Bishakha",
//   "aa@gmail.com",
//   "16",
// );
// console.log("end");

//13.3 setInterval
//setinterval=to repeatedly execute a specified function or code snippet at fixed time intervals (in milliseconds)
//clearinterval
// console.log("setInterval");
// console.log("start");
// let count = 0;
// const timerId3 = setInterval(() => {
//   console.log(count);
//   if (count === 2) {
//     clearInterval(timerId3); // method is used to cancel a timed, repeating action that was previously established by a call to the setInterval() method.
//   }
//   console.log("processing");
//   count += 1;
// }, 1000);
// console.log("end");

//13.4 fethuserconst
// console.log("Fethuser");
// //issue user paila aaunu paryo aani post pachi yesko lagi callback use garera garna milcha
// const fetchUser = () => {
//   setTimeout(() => {
//     console.log("user fetched");
//   }, 2000);
// };
// const fetchPost = () => {
//   setTimeout(() => {
//     console.log("user post fetched");
//   }, 1000);
// };
// fetchUser();
// fetchPost();
// console.log("end"); //output  end /n  user post fetched  /n user fetched.

//13.5 using callback to resolve the problem.
//in above example there is issue that post come first and then user comes later. in order maintain the order we use callback function in the previous era before aync.
// console.log("callback without parameter");
// const fetchUser = (callback) => {
//   setTimeout(() => {
//     console.log("FetchUser");
//     callback();
//   }, 2000);
// };
// const fetchPost = () => {
//   setTimeout(() => {
//     console.log("Fetch Post");
//   }, 1000);
// };
// fetchUser(fetchPost);

console.log("callback with parameter");
const fetchUser = (callback) => {
  setTimeout(() => {
    console.log("FetchUser");
    callback(null, { name: "Bishakha", id: 1 });
  }, 2000);
};
const fetchPost = (user, callback) => {
  setTimeout(() => {
    console.log("Fetch Post");
    callback(null, [
      { id: 1, userId: user.Id, title: "post 1" },
      { id: 2, userId: user.Id, title: "post 2" },
    ]);
  }, 1000);
};
fetchUser(fetchPost);

// //callback3
// const fetchUser = (callback) => {
//   //here changes
//   setTimeout(() => {
//     console.log("user fetched");
//     callback({ name: "Bishakha", id: 1 });
//   }, 2000);
// };
// const fetchPost = (user, callback) => {
//   setTimeout(() => {
//     console.log(user);
//     console.log("user post fetched", user.id);
//     callback(null, [
//       { id: 1, userId: user.id, title: "post 1" },
//       { id: 2, userId: user.id, title: "post 2" },
//     ]);
//   }, 1000);
// };
// fetchUser((err, user) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   fetchPost(user, (err, data) => {
//     if (err) {
//       console.log(err);
//       return;
//     }
//     console.log(data);
//   });
// });
// console.log("end");
