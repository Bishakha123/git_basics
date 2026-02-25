const fetchUser = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let error = false;
      if (error) {
        reject({ message: "user fetch failed" });
      } else {
        resolve({ name: "John", id: 1 });
      }
    }, 2000);
  });
};

const fetchPost=()=>{
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      let error=false;
      if(error)
      {
        reject({message:"user post failed"})
      }
      else{
        resolve[
          {id:1, name:user.id,title:"post1"},
          {id:2, name:user.id,title:"post2"},
        ]
      }
    },1000);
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
