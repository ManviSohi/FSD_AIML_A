const num=[1,2,3,4,5];
const b=num[0];
const c=num[1];
// const[b,c]=num;
console.log(b,c);

const student={
    name:"Manvi",
    age:20,
    branch:"AIML"
}
// const name=student.name;
// const age=student.age;
// const branch=student.branch;
// const{name,age,branch}=student;

const[name,age,branch]=[student.name,student.age,student.branch];
console.log(name,age,branch);