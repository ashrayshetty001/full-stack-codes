console.log("hello");
let pencilprice=10;
let EraserPrice=5;
//template literals
console.log(`the total is ${pencilprice+EraserPrice} rupees`)
//every character has a unique value called unicode
alert("it is a alert message");
prompt("how is this website");
n=parseInt(n);
console.error("it is an error message");
console.warn("it is a warninng message");
//String  methods
let str='     hello     '
console.log(str.trim());//removing spaces from both ends not inside 
console.log(str.toUpperCase());
console.log(str.indexOf("e"));
//method chaining is possible
str.slice(5);//str.slice(start,end)   str.slice(-3)->str.slice(length-3)
str.length;
str.replace("ello","i");
str.repeat(3);
let arr=["Ashray",34,54.0];
//array methods push,pop,unshift,shift,includes,indexOf,concat(arr1.concat(arr2)),reverse,slice,splice(splice(start,delectecount,unshift)),sort
for(fruit of fruits){
    console.log(fruit);//fruits may be string or array
}
let obs={
    name:"Ashray",
    usn : 21
}
//accessing values of object literals
obs["name"];
obs.name;
//delete
delete obs.name;
//object of objects
let ob1={
    ob2:{
        name:"ash"
    },
    ob3:{
        usn:21
    }
}
let arobs=[
    {},
    {}
]
Math.PI;//E,floor,abs,power,ceil,random
rannum=Math.floor(Math.random*10+1);
function hello(name){
    console.log("hello"+name);
}
hello();
let sum=function(a,b){//function expressions
    return a+b;

}
sum(2,3);
//hignorder functions passing the function as a argument to another function
try{}
catch{}
const sums=(a,b)=>{console.log(a+b);}//arrow function

setTimeout(()=>{console.log("this will execute after 4 sec")},4000);
let id=setInterval(()=>{console.log("this continue repeating after time again and again")},4000);
clearInterval(id);//to stop the setInterval

arr.forEach((n)=>{console.log(n);});
let maparr=arr.map((n)=>{return n*n;});
let newarr=arr.filter(function(n){return n%2==0;});//stores numbers whose return value is true
arr.every((n)=>{n%2==0;});//returns true if all elemnts become true for the function
arr.some((n)=>{n%2==0;});
arr.reduce((accumulator,Element)=>{accumulator+Element;});
console.log(...arr);//spread
function sum(...args){
    //Rest
}
let [firstval,secval,thirdval]=arr;//destructuring
//DOM
document.getElementById("idname").innerText="abc";//innerHTML,textcontent,value
val=document.getElementsByClassName()[0];
console.dir(val);
document.querySelector(".class");//#id,tag
document.querySelectorAll("p");
Obj.getAttribute("img");//setAttribute
obj.style.backgroundColor='red';//camelcase
obj.classList.add("classname");//remove,contains,toggle
obj.parentElement;//children,previosElementSibling,nextElementSibling
document.createElement("p");
obj.appendChild(newelement);//append,prepend,insertAdjacentElement(position,element),removeChild,remove
BigInt.onClick(function(){//onmouseenter,addEventListener
    alert("button clicked");//event.preventDefault(),event.key,event.code
})
//JS is single threaded means does one task at a time

//promise
new Promise((resolve,reject)=>{});
request.then(()=>{console.log("promise was accepted");});
.catch(()=>{console.log("promise was rejected");});
async 
throw
await //pauses the execution of surrounding asynchronous function until the promise is resolved or rejected