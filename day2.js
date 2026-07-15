function balCheck(money)
{
let bal=money;
if(bal>=1000)
{
    return"successfull";
}
else if(bal>1)
{
    return"no balance"
}
return "need some amount"
}

let returnGift=balCheck(500)
console.log(returnGift)

let bal2=function()
{
    return"this is variable function and Function Expression"
}
bal2()
let bal3 =() =>
{
    return"Arrow fuction"
}
bal3()

let apple=10
for(let i=0;i<5;i++)
{
    apple-=2;
    console.log("apple left: "+apple);
}

