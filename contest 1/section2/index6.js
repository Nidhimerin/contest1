let arr = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "A" }
];

let result = [];
let ids = [];

for (let i = 0; i < arr.length; i++) {
  if (!ids.includes(arr[i].id)) {
    ids.push(arr[i].id);
    result.push(arr[i]);
  }
}

console.log(result);