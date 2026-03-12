/////////////////////1//////////////

for (let i = 1; i <= 10; i++) {
    document.write(i)
    
    if(i===10)
    {
       break; 
    }
    document.write("-")
}

document.writeln(`<br>`)
document.writeln(`<br>`)

/////////////////////////////////////

////////////////2////////////////


let sum =0;

for (let i = 0; i<=30; i++){
    sum+=i
}
document.writeln("The sum of numbers between 0 and 30 is: "+sum)

document.writeln(`<br>`)
document.writeln(`<br>`)

///////////////////////////////////////////

//////////////////3//////////////////////

for (let i =1; i<=50; i++){
    if (i % 2 ===0)
    document.write(i+" ");
}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////4//////////////////////

//////////////////////////////////

for (let i=10; i>=1; i--){
    document.write(i+" ")
}
document.writeln(`<br>`)
document.writeln(`<br>`)

/////////////////////////////////////////

////////////////5////////////////

let size=5;

for(let i =0; i<size;i++)
{
    let rowChar=String.fromCharCode(65+i);
    for (let j=0; j<size; j++)
    {
        if (j < size-1 -i)
        {
            document.write("A ");
        }
        else {
      document.write(rowChar+" ")    
    }
    }
    document.writeln(`<br>`)

}


document.writeln(`<br>`)
document.writeln(`<br>`)


////////////////////////////////////////

/////////////////////6///////////////////

let size2=5;

for(let i =0; i<size2;i++)
{
    let rowNum=1+i;
    for (let j=0; j<size; j++)
    {
        if (j < size-1 -i)
        {
            document.write("1 ");
        }
        else {
      document.write(rowNum+" ")    
    }
    }
    document.writeln(`<br>`)

}


document.writeln(`<br>`)
document.writeln(`<br>`)

/////////////////////////////////////

///////////////////7/////////////////////

for(let i=0; i<5; i++ )
{
    for (let j=0; j<5;j++){
        if (i === j)
        {
            document.write(j+1)
        }
        else
            document.write("0")
    }
    document.writeln(`<br>`)


}

document.writeln(`<br>`)
document.writeln(`<br>`)

 ////////////////////////////// 

 //////////////////8///////////////
let fact=1;
for(let i =5; i>0; i--){
fact = i * fact
}

document.write("The factorial of 5 is: "+fact);

document.writeln(`<br>`)
document.writeln(`<br>`)

///////////////////////////////////

/////////////9////////////////

num =10;
let fib=[0,1]
for (let i =2; i<num; i++){

fib [i] = fib[i-1] + fib [i-2];

}
document.write("The fibbonachi for 10 numbers is: ")
for (let i = 0; i < fib.length; i++) {
    document.write(fib[i]+" ");
}

document.writeln(`<br>`)
document.writeln(`<br>`)


///////////////////////////////////

//////////////////10//////////////////


let string="Orange Coding school";
let count =0;

for(let i =0; i<string.length; i++)
{
if (string[i] ==="c" || string [i]=== "C")
    count++;
}
document.write("The characher c is repeated (" +count+") Times")

document.writeln(`<br>`)
document.writeln(`<br>`)


/////////////////////////////////

///////////////11//////////////////

for(let i =1; i<= 5 ; i++){
    for (let j= 1; j<=5; j++){
        document.write(i + " * "+ j + " = "+ Number(i*j)+" ")
    }
    document.writeln(`<br>`)
}

document.writeln(`<br>`)
document.writeln(`<br>`)

