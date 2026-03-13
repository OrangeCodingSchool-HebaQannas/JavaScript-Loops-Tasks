/////////////////////1//////////////
document.writeln(`<h2>Task 1</h2>`)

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

document.writeln(`<h2>Task 2</h2>`)

let sum =0;

for (let i = 0; i<=30; i++){
    sum+=i
}
document.writeln("The sum of numbers between 0 and 30 is: "+sum)

document.writeln(`<br>`)
document.writeln(`<br>`)

///////////////////////////////////////////

//////////////////3//////////////////////
document.writeln(`<h2>Task 3</h2>`)


for (let i =1; i<=50; i++){
    if (i % 2 ===0)
    document.write(i+" ");
}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////4//////////////////////

//////////////////////////////////

document.writeln(`<h2>Task 4</h2>`)


for (let i=10; i>=1; i--){
    document.write(i+" ")
}
document.writeln(`<br>`)
document.writeln(`<br>`)

/////////////////////////////////////////

////////////////5////////////////

document.writeln(`<h2>Task 5</h2>`)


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

document.writeln(`<h2>Task 6</h2>`)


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

document.writeln(`<h2>Task 7</h2>`)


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

 document.writeln(`<h2>Task 8</h2>`)

let fact=1;
for(let i =5; i>0; i--){
fact = i * fact
}

document.write("The factorial of 5 is: "+fact);

document.writeln(`<br>`)
document.writeln(`<br>`)

///////////////////////////////////

/////////////9////////////////
document.writeln(`<h2>Task 9</h2>`)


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
document.writeln(`<h2>Task 10</h2>`)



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
document.writeln(`<h2>Task 11</h2>`)


for(let i =1; i<= 5 ; i++){
    for (let j= 1; j<=5; j++){
        document.write(i + " * "+ j + " = "+ Number(i*j)+" ")
    }
    document.writeln(`<br>`)
}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////////////////////

//////////////12/////////////////////
document.writeln(`<h2>Task 12</h2>`)


let rows=5;
let num3 =1;
for (let i = 1; i<=rows;i++){
    for (let j=1; j<=i; j++)
    {
        document.write(num3+" ")
        num3++;
    }
    document.writeln(`<br>`)

}

    document.writeln(`<br>`)
    document.writeln(`<br>`)

///////////////////////////////////////

/////////////////13/////////////////////   
document.writeln(`<h2>Task 13</h2>`)


for (let i =1; i<=100; i++){
    if (i % 7 ===0)
    document.write(i+" ");
}

    document.writeln(`<br>`)
    document.writeln(`<br>`)

////////////////////////////////////////

//////////////////////14///////////////////   
document.writeln(`<h2>Task 14</h2>`)


let sum2 =0;

for (let i = 1; i<=100; i++){
    if(i % 2 != 0)
    sum2+=i
}
document.writeln("The sum of odd numbers between 1 and 100 is: "+sum2)

document.writeln(`<br>`)
document.writeln(`<br>`)

////////////////////////////////////

/////////////////15/////////////////
document.writeln(`<h2>Task 15</h2>`)


for(let i=1;i<=10;i++){
document.writeln((i*i) , " ")
}

document.writeln(`<br>`)
document.writeln(`<br>`)

///////////////////////////////////

///////////////16////////////////
document.writeln(`<h2>Task 16</h2>`)


for(let i =1; i<=30;i++){
    if(i % 3 ===0 && i % 5 ===0)
        document.writeln("FizzBuzz")
   else if (i % 3===0)
        document.writeln("Fizz");
    else if(i % 5 ===0 )
        document.writeln("Buzz");
    else 
        document.writeln(i);
}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////////////////////////////

///////////////17/////////////////
document.writeln(`<h2>Task 17</h2>`)


for (let i =0; i<=5; i++){
    for (let j=0; j<=i; j++){
        document.writeln("*")
    }
    document.writeln(`<br>`)
}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////////////////////////////

////////////////////18///////////////
document.writeln(`<h2>Task 18</h2>`)


for (let i =5; i>=0; i--){
    for (let j=0; j<=i; j++){
        document.writeln("*")
    }
    document.writeln(`<br>`)
}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////////////////////////

///////////////////19/////////////
document.writeln(`<h2>Task 19</h2>`)


for (let i =1; i<=5; i++){
    for (let j=1; j<=i; j++){
        document.writeln(j)
    }
    document.writeln(`<br>`)
}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////////////////////

///////////////20//////////////////
document.writeln(`<h2>Task 20</h2>`)


for (let i =1; i<=5; i++){
    for (let j=1; j<=i; j++){
        document.writeln(i)
    }
    document.writeln(`<br>`)
}

document.writeln(`<br>`)
document.writeln(`<br>`)

////////////////////////////////

////////////21////////////////

document.writeln(`<h2>Task 21</h2>`)



for(let i = 1; i<=200; i++){
    let sum4=0;
    let temp =i;

    while (temp>0){
        let lastDigit=temp%10;
        sum4+=lastDigit;
        temp=Math.floor(temp /10);
    }

    if (sum4 ===5){
        document.write(i+`<br>`)
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)

///////////////////////////////////////

//////////////////22////////////////////
document.writeln(`<h2>Task 22</h2>`)


for(let i =1; i<=100; i++){
    let first = i;
    let last = i % 10;

    while (first >= 10)
        first = Math.floor(first/10);
    
    if (first > last)
        document.write(i+" ");
}

document.writeln(`<br>`)
document.writeln(`<br>`)

////////////////////////////////////////////

//////////////////23///////////////////////
document.writeln(`<h2>Task 23</h2>`)

for(let i =1; i<=100; i++){
    let first = i;
    let last = i % 10;

    while (first >= 10)
        first = Math.floor(first/10);
    
    if (first === last && i >9)
        document.write(i+" ");
}

document.writeln(`<br>`)
document.writeln(`<br>`)

///////////////////////////////////////

/////////////24///////////////////

document.writeln(`<h2>Task 24</h2>`)


for (let i =1; i<=300;i++){
    let product = 1;
    let temp = i;
    let hasZero=false;

    while (temp > 0){
       let digit = temp % 10;

       if (digit ===0){
        hasZero=true;
        break;
    }

    product*=digit;
    temp=Math.floor(temp/10);
    }

    if (!hasZero && i % product === 0) {
        document.write(i + " ");
    }

}

document.writeln(`<br>`)
document.writeln(`<br>`)

/////////////////////////////////////

//////////////////////25//////////////////
document.writeln(`<h2>Task 25</h2>`)


for (let i =1; i<=100;i++){
    let product = 1;
    let sum5=0;
    let temp = i;
    let hasZero=false;

    while (temp > 0){
       let digit = temp % 10;

       if (digit ===0){
        hasZero=true;
        break;
    }

    product*=digit;
    sum5 +=digit;
    temp=Math.floor(temp/10);
    }

    if (!hasZero && sum5 === product ) {
        document.write(i + " ");
    }

}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////////////////////////

//////////////26///////////////////
document.writeln(`<h2>Task 26</h2>`)


for (let i = 1; i <= 500; i++) {
    let temp = i;
    let reversed = 0;

    while (temp > 0) {
        let digit = temp % 10;
        reversed = (reversed * 10) + digit; 
        temp = Math.floor(temp / 10);
    }
    if (reversed % 3 === 0) {
        document.write(i + " ");
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)

////////////////////////////////////

//////////////27////////////////////////
document.writeln(`<h2>Task 27</h2>`)


for (let i =10; i<=200;i++){
    let first, last;

    if(i<100){
        first = Math.floor(i/10);
        last = i% 10;

        if (Math.abs(first-last)===2){
            document.write(i+" ")
        }
    }
    else {
        let hund = Math.floor(i/100);
        let tens = Math.floor((i / 10) % 10);
        let units = i % 10;

        if (Math.abs(hund - tens) === 2 || Math.abs(tens - units) === 2) {
            document.write(i + " ");
        }
    }


}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////////////////////

///////////////////////28////////////////////////////
document.writeln(`<h2>Task 28</h2>`)



for(let i = 10; i<=500; i++){
    let s=i.toString();
    let isAscending = true;

    for (let j=0; j< s.length -1; j++){
        if (s[j] >= s[j+1]){
            isAscending=false;
            break;
        }
    }

    if (isAscending){
        document.write(i+" ");
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)

///////////////////////////////////////////////

//////////////////////////29///////////////////////////////
document.writeln(`<h2>Task 29</h2>`)


for(let i = 10; i<=500; i++){
    let s=i.toString();
    let isdescending = true;

    for (let j=0; j< s.length -1; j++){
        if (s[j] <= s[j+1]){
            isdescending=false;
            break;
        }
    }

    if (isdescending){
        document.write(i+" ");
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////////////////////////////////////

///////////30///////////////////
document.writeln(`<h2>Task 30</h2>`)


for(let i=1; i<=300;i++){
    let lastDig = i %10;
    let remain= Math.floor(i/10);
    let sum6= 0;
    let temp=remain;

    while (temp > 0){
        sum6+=temp % 10;
        temp= Math.floor(temp/10);
    }

    if (i>9 && lastDig === sum6){
        document.writeln(i+" ")
    }

}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////////////////////////////////

/////////////31//////////////////////
document.writeln(`<h2>Task 31</h2>`)


for (let i =1; i<=200;i++){
    let st=String(i);
    let sum=0;

    for (let char of st){
        sum +=Number(char);
    }

    if (sum >10){
        document.write(i+" ");
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)

/////////////////////////////////////

///////////////32//////////////////////////
document.writeln(`<h2>Task 32</h2>`)


for (let i=1; i<=500; i++){
    let st=String(i);
    let sum=0;
    let isPrime=true;

    for(let char of st){
        sum += Number(char);
    }

    if (sum<2){
        isPrime=false;
    }

    else {
        for(let j =2; j<=Math.sqrt(sum); j++){
            if (sum % j ==0){
                isPrime=false;
                break;
            }
        }
    }

    if (isPrime){
        document.write(i+" ")
    }
}

///////////////////////////////////////

///////////////33///////////////////
document.writeln(`<h2>Task 33</h2>`)


for(let i =1;i<=300;i++){
    let st=String(i);

    if (st.length===2){
        if(st[0]===st[1]){
            document.write(i+" ")
        }
    }

    else if(st.length===3){
        let da=st[0];
        let db=st[1];
        let dc=st[2];

        if((da === db || db === dc || da === dc) && !(da === db && db===dc &&db === dc)){
            document.write(i+" ")
        }
        
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////////////////////////

////////////////34////////////////////
document.writeln(`<h2>Task 34</h2>`)


for (let i=1; i<=200; i++){
    let st=String(i);
    let revSt="";

    for(let char of st){
        revSt=char+revSt;
    }

    let rever= Number(revSt);
    if (rever > i){
        document.write(i+" ")
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)

///////////////////////////////////

/////////////////35////////////////
document.writeln(`<h2>Task 35</h2>`)


for(let i = 1; i<=500; i++){
    let st=String(i);
    let prod=1;

    for(let char of st){
        prod= prod*Number(char);
    }

    if (prod % 5 ===0){
        document.write(i+" ");
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////////////////////

/////////////////36////////////////
document.writeln(`<h2>Task 36</h2>`)


for(let i = 1; i<=300; i++){
    let st=String(i);
    let sum=0;

    for (let char of st){
        sum+=Number(char);
    }

    if (sum === (st.length*5)){
        document.write(i+" ")
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)


/////////////////////////////////////////

////////////////////37///////////////
document.writeln(`<h2>Task 37</h2>`)


for (let i = 1; i<=500; i++){
    let st=String (i);
    let revSt="";

    for (let char of st){
        revSt=char+revSt;
    }

    let rever= Number(revSt);

    if(rever %2 ===0){
        document.write(i+" ")
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)


/////////////////////////////////////

/////////////////38////////////////////
document.writeln(`<h2>Task 38</h2>`)


for(let i = 1; i<=300; i++){
    let st=String(i);

    let first=Number(st.at(0));
    let last = Number(st.at(-1));

    if ((last*last)=== first){
        document.writeln(i+" ")
    }

}

document.writeln(`<br>`)
document.writeln(`<br>`)


//////////////////////////////////

////////////////////39////////////////
document.writeln(`<h2>Task 39</h2>`)


for (let i =1; i<=500; i++){
    let st=String(i);
    let sum=0;

    for(let char of st){
        let n = Number(char);
        sum+=n;
    }

    if (sum % st.length===0){
        document.writeln(i+" ")
    }

}

document.writeln(`<br>`)
document.writeln(`<br>`)


///////////////////////////////////////

////////////////40////////////////
document.writeln(`<h2>Task 40</h2>`)


for (let i= 1; i <=1000;i++){
    let st = String(i);
    let sum=0;

    for(let char of st){
        let n=Number(char);
        sum+=n;
    }
    if (sum === 15){
        document.write(i+" ")
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)


///////////////////////////////////

/////////////41/////////////////////
document.writeln(`<h2>Task 41</h2>`)


for (let i =1; i<=1000; i++){
    let stri=String(i);
    let sum7=0;
    let mul=1;

    for (let char of stri){
        let dig=Number(char);
        sum7+=dig;
        mul*=dig;
    }
    if (sum7 === mul){
        document.writeln(i+" ")
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)


///////////////////////////////////

///////////////////42////////////////
document.writeln(`<h2>Task 42</h2>`)


for (let i =1; i<=1000; i++){
    let st = String(i);
    let revSt = "";

    for (let char of st){
        revSt=char+revSt;
    }

    let rever = Number(revSt);

    if (rever + 9 === i){
        document.writeln(i+" ")
    }


}

document.writeln(`<br>`)
document.writeln(`<br>`)

/////////////////////////////////////

///////////////43//////////////////
document.writeln(`<h2>Task 43</h2>`)


for (let i  =1 ; i <=1000; i++){
    let square= i*i;
    let st = String (i);
    let stSquare=String(square);

    if (stSquare.endsWith(st)){
        document.write(i+ " ")
    }


}
document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////////////////////

////////////////////44////////////////
document.writeln(`<h2>Task 44</h2>`)


for (let i =1; i<=1000; i++){
    let st = String(i);
    let revSt = "";

    for (let char of st){
        revSt=char+revSt;
    }

    let rever = Number(revSt);
    let dif = Math.abs(rever-i);

    if (dif % 9 ===0){
        document.writeln(i+" ")
    }


}

document.writeln(`<br>`)
document.writeln(`<br>`)

/////////////////////////////////////

///////////////////45////////////////
document.writeln(`<h2>Task 45</h2>`)


for (let i = 1; i <= 1000; i++) {
    let st = String(i);
    let sum = 0;
    let revSt = "";

    for (let char of st) {
        sum+=Number(char);
        revSt=char+revSt;
    }

    let rever=Number(revSt);
    if (sum===rever){
        document.write(i+" ");
    }
}


document.writeln(`<br>`)
document.writeln(`<br>`)

/////////////////////////////////////

///////////////46/////////////////
document.writeln(`<h2>Task 46</h2>`)


for (let i = 1; i<=1000; i++)
{
    let st=String(i);
    let sum =0;
    let mul =1;

    for (let char of st){
        sum+= Number(char);
        
    }

    mul= sum*sum;

    if (mul === i){
        document.write(i+" ")
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)

//////////////////////////////////////

////////////////47/////////////////
document.writeln(`<h2>Task 47</h2>`)


for (let i =1; i<=1000; i++){
    let stri=String(i);
    let sum=0;
    let mul=1;

    for (let char of stri){
        let dig=Number(char);
        mul= dig *dig *dig;
        sum+=mul;
    }
    if (sum === i){
        document.writeln(i+" ")
    }
}


document.writeln(`<br>`)
document.writeln(`<br>`)

///////////////////////////////////

////////////////48//////////////////
document.writeln(`<h2>Task 48</h2>`)


for(let i =1; i<=1000; i++){
    let st=String(i);
    let revSt= "";

    for (let char of st){
        revSt= char+ revSt;
    }

    let rever = Number(revSt);
    let isPrime=true;
    
    if (rever<2){
        isPrime=false;
    }

    else{
        for (let j=2; j<=Math.sqrt(rever); j++){
            if (rever % j === 0){
                isPrime = false;
            break;
            }
        }
    }

    if (isPrime){
        document.write(i+" ")
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)

////////////////////////////////////////

///////////////////49////////////////
document.writeln(`<h2>Task 49</h2>`)


for (let i =1; i<=1000; i++){
    let stri=String(i);
    let sum7=0;
    let mul=1;

    for (let char of stri){
        let dig=Number(char);
        sum7+=dig;
        mul*=dig;
    }
    if (sum7 === mul){
        document.writeln(i+" ")
    }
}

document.writeln(`<br>`)
document.writeln(`<br>`)

////////////////////////////////////

/////////////50////////////////////
document.writeln(`<h2>Task 50</h2>`)


let d1, d2,d3, rev=0;
let multi =1;
let str="";

for(let i =1; i<=1000; i++){
    str = String(i);
    if (str.length===2){
        d1=str.at(0);
        d2=str.at(1);
        rev+=d2+d1
        rev=Number(rev);
        multi=rev*i;
        multi=String(multi);
        if (multi.at(-1)==="1")
            document.write(i+" ");
    }

    else if (str.length===3){
        d1=str.at(0);
        d2=str.at(1);
        d3=str.at(2);
        rev+=d3+d2+d1;
        rev=Number(rev);
        multi=(rev*i);
        multi=String(multi);
        if (multi.at(-1)==="1")
            document.write(i+" ");
    }
    
    else{
        rev=i;
        multi=rev*i;
        multi=String(multi);
        if (multi.at(-1)==="1")
            document.write(i+" ")
    }

    multi=1;
    rev="";

}

document.writeln(`<br>`)
document.writeln(`<br>`)