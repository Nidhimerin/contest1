const orders = [
  "Laptop",
  "Mouse",
  "Laptop",
  "Keyboard",
  "Laptop",
  "Mouse"
];

let freq = {};

for (let i = 0; i < orders.length; i++) {
    let item = orders[i];

    if (freq[item]) {
        freq[item]++;
    } else {
        freq[item] = 1;
    }
}

let maxCount = 0;
let product = "";

for (let key in freq) {
    if (freq[key] > maxCount) {
        maxCount = freq[key];
        product = key;
    }
}

console.log({
    product: product,
    count: maxCount
});


