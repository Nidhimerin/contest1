const students= [
  { name:"Aman", marks:78 },
  { name:"Riya", marks:91 },
  { name:"Kabir", marks:65 }
];

for (i=0;i<length(students);i++){
    students.grade=marks;
    if(students.grade>=90){
        console.log("A")
    }
    else if(students.grade>70 && students.marks<89){
        console.log("B")
    }
    else{
        console.log("C")
    }
}
