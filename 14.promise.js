//14 Promise
// represents a value that will be available later.
// use for= resolve the proble of callback= hard to maintain, hard to read,reslove the problem   pyramid of doom,callback hell

// yauta object ho.
// jasle async task eventally success represent garcha
// array ko afno 'this' hudaina

// 14.1 States
// pending=initial case .neither fulfilled niether completed
// fulfilled=the operation was completed successfully.
// rejected=the operation failed.

// es 6 2015 update aagadi thiyo callback pachi promise aayako.
// console.log("Promise");
// const promise = new Promise((resolve, reject) => {
//   resolve("promise resolved."); //note:it will be resolve or reject only one return
//   //reject("promise rejected.");
//   return;
// });
// console.log(promise); //output Promise { 'promise resolved.' }

// console.log("Promise using setTimeout");
// console.log("start");
// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     //reject("promise rejected.");
//     resolve("promise resolved.");
//   }, 2000);
// });
// console.log(promise); //output promise{<pending>}
// console.log("end");

//14.2 Handling promise
//future ma promise reject or success huncha tespachi k garne aaheele nai bhancha
//.then() //success case lai bhanne mattra handle garcha.

// promise
//   .then((data) => {
//     //promise ma k pass gareko ho tyo data ma jancha
//     console.log(data);
//   })
//   .catch((data) => {
//     //catch use in rejected case only.
//     console.log(data);
//   })
//   .finally((data) => {
//     console.log("finally");
//   });

// console.log("promise resolve callback");
// const fetchUser=()=>{
//     return new Promise((resolve,reject)={
//         setTimeout(()=>{
//             let error = false;
//    if(error){
//     reject()
//    }else{
//     resolve({name:"John",id:1})
//    }
//         },2000);
//     });
// };
// console.log("end");
// const fetchUser = (callback) => {
//   setTimeout(() => {
//     console.log("user fetched");
//     callback({ name: "Bishakha", id: 1 });
//   }, 2000);
// };

// const fetchPost = (user, callback) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       let error = false;
//       if (error) {
//         reject({ message: "post fetch failed." });
//       } else {
//         resolve(
//           { id: 1, userId: user.id, title: "post 1" },
//           { id: 2, userId: user.id, title: "post 2" },
//         );
//       }
//     }, 1000);
//   });
// };
// //handling promise
// //const userPromise=fetchUser();
// fetchUser().then((user) => {
//   console.log(user);
// });
// fetchPost({ id: 1 }).then((posts) => {});
// userPromise.console.log("end");

// //14.3 promise chaining
// const fethUser = fetchUser()
//   .then((user) => {
//     console.log(user);
//     fetchPost().then((posts) => {
//       console.log(posts);
//     });
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// const fetchComments = (posts) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       let error = true;
//       if (error) {
//         reject({ message: "comments fetch failed." });
//       } else {
//         resolve([{ id: 1, userId: posts.userId }]);
//       }
//     });
//   });
// };
//new

//14.3 Promise Chain
//get data from json placeholder
// fetch("https://jsonplaceholder.typicode.com/todos/1")
//   .then((response) => {
//     console.log(response);
//     return response.json(); //note: json help to convert to object
//   })
//   .then((data) => {
//     //note: it gives actual data
//     console.log(data);
//   })
//   .catch((err) => {
//     //note: if error then it gives error message.
//     console.log(err);
//   });
// //output.. { userId: 1, id: 1, title: 'delectus aut autem', completed: false }

//14.4 async /await
//syntatic sugar=syntax different but kam same

//14.4.1 async function
//async= huda wait garnu pardaina. automatically promise return garcha
// console.log("Aync Function Simple example");
// const add = async () => {};
// add();
// console.log("end");

const fetchUser = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let error = false;
      if (error) {
        reject({ message: "User fetch failed" });
      } else {
        resolve({ name: "John", id: 1 });
      }
    }, 2000);
  });
};

const fetchPost = (user) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let error = false;
      if (error) {
        reject({ message: "posts fetch failed" });
      } else {
        resolve([
          { id: 1, userId: user.id, title: "post 1" },
          { id: 2, userId: user.id, title: "post 2" },
        ]);
      }
    }, 1000);
  });
};

const fetchComments = (post) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let error = true;
      if (error) {
        reject({ message: "comments fetch failed" });
      } else {
        resolve([
          { id: 1, userId: post.userId, title: "comment 1" },
          { id: 2, userId: post.userId, title: "comment 2" },
        ]);
      }
    }, 1000);
  });
};
const fetchData = async () => {
  const user = await fetchUser(); //note: by using await fetchpost won't execute until we get fetchuser
  console.log(user);
  const posts = await fetchPost(user);
  console.log(posts);
  const comments = await fetchComments(posts[0]);
  console.log(comments);
};
fetchData();
console.log("end");

//14.5 try catch

// const fetchUser = () => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       let error = false;
//       if (error) {
//         reject({ message: "User fetch failed" });
//       } else {
//         resolve({ name: "John", id: 1 });
//       }
//     }, 2000);
//   });
// };

// const fetchPost = (user) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       let error = false;
//       if (error) {
//         reject({ message: "posts fetch failed" });
//       } else {
//         resolve([
//           { id: 1, userId: user.id, title: "post 1" },
//           { id: 2, userId: user.id, title: "post 2" },
//         ]);
//       }
//     }, 1000);
//   });
// };

// const fetchComments = (post) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       let error = true;
//       if (error) {
//         reject({ message: "comments fetch failed" });
//       } else {
//         resolve([
//           { id: 1, userId: post.userId, title: "comment 1" },
//           { id: 2, userId: post.userId, title: "comment 2" },
//         ]);
//       }
//     }, 1000);
//   });
// };
// const fetchData = async () => {
//   try {
//     const user = await fetchUser();
//     console.log(user);
//     const post = await fetchPost(user);
//     //const error = new Error("new error");
//     // if (error) {
//     //   throw error;
//     // }

//     //console.log(error);
//     console.log(post);
//     const comments = await fetchComments(post[0]);
//     console.log(comments);
//   } catch (error) {
//     console.log(error);
//   } finally {
//     console.log("finally");
//   }
// };
// fetchData();
// console.log("end");

// //task
// const fetchPosts=async(userId)=>{
//     try{
//         const postRes=await fetch("httpts");
//         const posts=await  commentRes.json();

//     }
// }

// const fetchData=async()={
//     try{
//         const postRes=await fetch(
//             "https://jsonplaceholder.typicode.com/posts?userId=1",

//         );
//         const posts=await postRes.json()
//         const comentsRes=await fetch("https://jsonplaceholder.typicode.com/posts[1].id");
//          const comments=await fetch()
//     }
//     catch(error){
//         console.log(error);
//     }
// }

//event loop
//typescript
//github
