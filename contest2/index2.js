const products=[
    {name:"laptop",price:80000},
    {name:"Mouse",price:500},
    {name:"Monitor",price:15000},
    {name:"Keyboard",price:1200}
];
let ans=products.filter(n=> n.price>=5000);
console.log(ans);
