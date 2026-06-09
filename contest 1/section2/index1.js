const user1 = [
  { user: "A", amount: 100 },
  { user: "B", amount: 200 },
  { user: "A", amount: 50 }
];

const result = {};

for (const t of user1) {
  if (result[t.user]) {
    result[t.user] += t.amount;
  } else {
    result[t.user] = t.amount;
  }
}

console.log(result);