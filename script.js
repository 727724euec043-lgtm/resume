let a=20
let b=30
console.log(a+b)
console.log(a-b)
console.log(a*b)
console.log(a/b)
console.log(a%b)
let age=20
console.log(age>10);
console.log(age<10);
console.log(age==10);
console.log(age!=10);
let ag=19
let voterid=false
console.log(ag >=18 && voterid==true);
console.log(ag >=18 || voterid==true);
let islan=true
console.log(!islan);
let ticket = true
if(ticket == true)
{
    console.log("you can watch the movie");
}
else{
    console.log("you cannot watch the movie");
}
let signal="green"
if(signal=="red")
{
    console.log("stop");
}
 else if(signal=="green")
{
    console.log("go");
}
 else if(signal=="yellow")
{
    console.log("wait");
}
else
{
    console.log("signal is not working");
}
let department="ECE"
switch(department)
{
    case "EEE":
        console.log("EEE BLOCK")
        break;
    case "ECE":
        console.log("ECE BLOCK")
        break;
    default:
        console.log("Invalid department")
}