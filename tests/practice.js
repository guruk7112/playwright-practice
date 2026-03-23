//if the 1st value is true return 2 nd value
let x=true;
let y=10;
console.log(x &&= 10,'\nand logical assignment operator');

//if the 1st value is true assign 1st value or 2nd value if it false
let b=true;
let a=10;
console.log(b ||= 20,'\nor logical assignment operator');

//if the 1st value is undefined, null , 0 return 2 nd value or return 1st value.
let c=undefined//null, 0
let d=10;
console.log(c ??= d,'\nnullishe coalescing assignment operator');

//string it is going to check character by character so false
let text1="5";
let text2="10";
console.log(text1<text2); //false

//checking ascii characters
let alp='a';
let alp1='b';
console.log(alp<alp1)  //true

let text='';
//switch
switch(new Date().getDay()){
    case 4:
    case 5:
    text ='soon it is weekend';
    break;
    case 6:
    text='it is weekend';
    break;
    default :
    text='looking forward to the weekend';
}
console.log(text);