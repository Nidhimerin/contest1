let arr = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

let result = {};

for (let i = 0; i < arr.length; i++) {
  result[arr[i].id] = arr[i].name;
}

console.log(result);  

