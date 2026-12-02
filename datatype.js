//Immutable
let a=7382;
a+15;
console.log(a);



//Mutable

let empName={
    "name":"Santhosh",
    "age":30
};
console.log(empName);
console.log(empName.name);
console.log(empName.age);

//boolean

let isActive=10;
let isactive;
console.log(isActive);
console.log(isactive);
let isActive1= 20>10;
console.log(isActive1); 

//object

let santhoshdetails=
    {
        name:"Santhosh",
        age:30,
        isActive:true,
        address:{
            city:"Bangalore",   
        }
    }
console.log(santhoshdetails);
console.log(santhoshdetails.name);
console.log(santhoshdetails.age);
console.log(santhoshdetails.isActive);
console.log(santhoshdetails.address.city);
console .log("Details are: "+santhoshdetails.name+" "+santhoshdetails.age+" and "+santhoshdetails.isActive);
console.log("Details are: ${santhoshdetails.name} ${santhoshdetails.age} and ${santhoshdetails.isActive}");
console .log("Details are: ${santhoshdetails}");


//without object
let surname="Santhosh";
let firstname='Neerumalla';
let age=30;


console.log("Details are: "+surname+" "+firstname+" and "+age);
console.log(age);  
console.log(`Details are: ${surname} ${firstname} and ${age}`);

