console.log("Wellcome to the TypeScript");

//  array

let names: string[] = ["Shakibul", "Rokibul", "Robiul", "Rusha"];
let age: number[] = [20, 40, 60, 90];

names.push("Khalid");
age.push(90);

// Type inference Width array

let myFruits = ["apple", "Bananas", "Painaple", "Orange", "Mango"];
myFruits.push("Pearches");

const f = myFruits[4];

let think = [1, true, "Shakibul"];
const t = think[0];

//  Object literals

let user: { firstName: string; age: number; id: number } = {
  firstName: "Md Shakibul Islam",
  age: 20,
  id: 1,
};

user.firstName = "Shakibul";
user.id = 1234;

// type inference width Object literal

const person = {
  name: "luigi",
  score: 20202,
  is2026: true,
};

person.name = "Browser";
person.score = 2026;
person.is2026 = false;

