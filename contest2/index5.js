const users= [
  {
    name:"Aman",
    orders: ["Laptop","Mouse"]
  },
  {
    name:"Riya",
    orders: ["Keyboard"]
  }
];

console.log(users.flatMap(n=> n.orders));


//ans={}
//for(i=0;i<users.length;i++){
 //   for(j=0;i<users.length;j++){
 //   ans=(users[i][j].orders)
 //   console.log(ans);
 //   }
//}



