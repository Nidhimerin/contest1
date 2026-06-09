let obj = {
  a: 0,
  b: null,
  c: "hello",
  d: undefined,
  e: 5
};

let result = {};

for (let i in obj) {
  if (obj[i]) {
    result[i] = obj[i];
  }
}

console.log(result);
