const a=[1,2,3,4,5];
const b=a.filter((i)=>(i%2==0));
console.log(b);
const c=b.map((i)=>(i*i));
console.log("Square=",c);
const d=c.reduce((i,s)=>s+i);
console.log("Sum of Square=",d);
