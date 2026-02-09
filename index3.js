// 1. Opprett en array og skriv en JavaScript-funksjon for å hente det første elementet i en array. 
let arr = [3, 1, 2, 9]
arr [0] 

// 2. Opprett en array og skriv en JavaScript-funksjon for å få det siste elementet i en array.  
// Hint: Bruk Length method. 

 let arr2 = [3, 1, 2, 9]
 let lastarr = arr2[arr2.length - 1]

//  console.log(lastarr);
 

// 3. Opprett en array som inneholder tall. Skriv deretter en funksjon som beregner summen av tallene. 
let myArray =[1, 5, 10, 25];
let sum = 0;
let i; 

// Loop through the array elements and store the sum in the sum variable
for (i = 0; i < myArray.length; i++) {
  sum += myArray[i];
}

console.log(sum);

 

// 4. let animals = ["katt", "hund", "fugl", "fisk"]; 
// Skriv en funksjon som finner indeksen til "fugl" i arrayen. Hint: Bruk indexOf()-metoden. 
 let animals = ["katt", "hund", "fugl", "fisk"];
 console.log(animals.indexOf("fugl"));
 


// 5. let numbers = [2, 5, 8, 2, 4, 2, 9];  
// Skriv en funksjon som finner den siste indeksen til tallet 2 i arrayen. 
// Hint: Bruk lastIndexOf()-metoden
let numbers = [2, 5, 8, 2, 4, 2, 9];  
let index = numbers.lastIndexOf(2)
console.log(index);

// 6.
let fruits = ["eple", "banan", "appelsin"];
fruits.shift();
fruits.push("grape")
console.log(fruits);

// 7.
let numbers2 = [12, 5, 8, 1, 19, 3];
console.log(numbers2.sort());

// 1, 12, 19, 3, 5, 8

// 8. Skriv et JavaScript-program for å beregne summen av hver enkelt indeksverdi: 
let List1 = [1,2,3,4,5]
let List2 = [0,1,2,3,4]
var nyList =[]
var leng = List1.length;
 console.log(typeof(nyList));
for (let i = 0; i < leng; i++) {
  var summen = List1[i] + List2[i]
  nyList.push(summen)
 
}
console.log(`Oppgave 8 ${nyList}`);
 
// 1.


// 2.
let ar = [1, 4, 5, 8, 9]
console.log(Math.max(...ar));


// 3.


// 4.
let ar3 = [1, 4, 5, 8, 9]
console.log(Math.min(...ar3));
console.log(Math.max(...ar3));


// 5. Sortering av en array i stigende rekkefølge i JavaScript (fra minste til største) 
let arr4 = [4,8,2,1,9]
console.log();

