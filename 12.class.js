//12 Class
//12.1 this=
// refers the object it belongs to
// it has different value depending on where it is used.
// in default it is the global object.
// if we used => then we cannot use the "this "keyword. but in 1 ways we can do it.i.e.hhild afno this use garna napayani parent ko use garna  milha

console.log("this without using =>");
let user = {
  name: "Bishakha",
  email: "aa@gmail.com",
  password: "12345",
  getName() {
    console.log(this);
    return this.name;
  },
};
console.log(user.getName()); //output {...} Bishakha

console.log("this with =>");
let user1 = {
  name: "Anish",
  email: "bb@gmail.com",
  password: "678910",
  getName() {
    const func = () => {
      console.log(this);
      return this.name;
    };
    return func();
  },
};
console.log(user1.getName()); //ouput {...} Anish

//12.2 Class
//blueprint of object
//class return only object.
//class bhanna object k k huncha define shape define garne. value kaheele bhandaina.

console.log("Class User");
class User {
  name;
  email; //it is not private so no need to write this line.
  #password; //# key means its private and this line is compulsory

  constructor(name, email, password) {
    this.name = name;
    this.email = email;
    this.#password = password;
  }
  getPassword() {
    //for private this line is compulsory
    return this.#password;
  }
}
const bishakha = new User("Bishakha", "bishakha@gmail.com", "12345");
const anish = new User("Anish", "anish@gmail.com", "678910");

console.log(bishakha.name);
console.log(anish.name);
console.log(bishakha.getPassword()); //private so to access password we need to write this line.

//user ra student ma name,email,password.same cha so inheritance use garnu paryo.
console.log("Inheritance");
class Student extends User {
  rollno;
  phone;
  faculty;

  constructor(name, email, password, rollno, phone, faculty) {
    super(name, email, password);
    this.rollno = rollno;
    this.phone = phone;
    this.faculty = faculty;
  }
}
const studentBishakha = new Student(
  "Bishakha",
  "bishakha@gmail.com",
  "12345",
  "1",
  "9840000001",
  "Science",
);
const studentAnish = new Student(
  "Anish",
  "anish@gmail.com",
  678910,
  "2",
  "9840000002",
  "Commerce",
);

console.log(studentBishakha.name);
console.log(studentBishakha.rollno);

//12.2 Static
console.log("Not Using Static");
class Calculator {
  add(a, b) {
    return a + b;
  }
  sub(a, b) {
    return a - b;
  }
  div(a, b) {
    return a / b;
  }
}
const calculator = new Calculator();
console.log(calculator.add(10, 5)); //15
console.log(calculator.sub(10, 5)); //5
console.log(calculator.div(10, 5)); //2

console.log("Using Static");
class Calculator2 {
  static add(a, b) {
    return a + b;
  }
  static sub(a, b) {
    return a - b;
  }
}
console.log(Calculator2.add(20, 2)); //22

//async
//getter/setter
