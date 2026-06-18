const students= [
  { name:"A", branch:"CSE" },
  { name:"B", branch:"ECE" },
  { name:"C", branch:"CSE" },
  { name:"D", branch:"ME" }
];

//let ans=students.filter(n=> students.filter(t=> t.branch==n.branch).length>1)
//console.log(ans)
let result={}
students.forEach((student) =>{
    if(!result[student.branch]){
        result[student.branch]=[]
    }
    result[student.branch].push(student.name)
})
console.log(result);