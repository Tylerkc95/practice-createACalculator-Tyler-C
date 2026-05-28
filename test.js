let numbers = "1,2,3"
let newnumbers

console.log(...numbers.split(","))
console.log(typeof numbers)

console.log(Math.SQRT2(2))

/*
node test
*/









/*function addPancake(count) {
   console.log(`Adding pancake #${count} to the stack`);
   
  // Base Case: Stop when we reach pancake #1
   if (count === 1) {
       console.log("All pancakes are stacked!");
       return;
   }

   // Recursive Case: Add the next pancake on top
   addPancake(count - 1);
   console.log(`Eating pancake #${count}`);
}
// Start the process with 5 pancakes
addPancake(5);*/