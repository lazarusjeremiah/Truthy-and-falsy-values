/* to know truthy or falsy values */

console.log(Boolean(0)) //falsy
console.log(Boolean("Jonas")) //Truthy
console.log(Boolean(undefined)) //falsy
console.log(Boolean({})) //Truthy
console.log(Boolean("")) //falsy

//example using if statement
const money = 0;
if (money) {
  console.log("Don't spend it all..");
} else {
  console.log("You should get a job!");
}

//example 2
let height;  // already a falsy value because is empty

if (height) {
  console.log("YAY! Height is defined");
} else {
  console.log("Height is UNDEFINED");
}
