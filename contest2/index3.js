const users= [
  { id:1, email:"a@test.com" },
  { id:2, email:"b@test.com" },
  { id:3, email:"a@test.com" },
  { id:4, email:"c@test.com" }
];

let ans=users.filter(n=> users.filter(t=> t.email==n.email).length>1)
console.log(ans)

