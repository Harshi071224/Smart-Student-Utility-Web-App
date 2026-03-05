function showSection(id){

let sections=document.querySelectorAll("section");

sections.forEach(sec=>sec.classList.remove("active"));

document.getElementById(id).classList.add("active");

}


function calculateGrade(){

let name=document.getElementById("studentName").value;

let marks=document.querySelectorAll(".marks");

let total=0;

for(let i=0;i<marks.length;i++){

total+=Number(marks[i].value);

}

let avg=total/marks.length;

let grade="";
let color="";

if(avg>=90){grade="A+";color="green";}
else if(avg>=75){grade="A";color="blue";}
else if(avg>=60){grade="B";color="orange";}
else if(avg>=50){grade="C";color="brown";}
else{grade="Fail";color="red";}

document.getElementById("gradeResult").innerHTML=
`Name:${name}<br>Total:${total}<br>Average:${avg.toFixed(2)}<br>
Grade:<span class="badge" style="background:${color}">${grade}</span>`;

}

function resetGrade(){

document.querySelectorAll("input").forEach(i=>i.value="");

document.getElementById("gradeResult").innerHTML="";

}

function checkPalindrome(){

let word=document.getElementById("palInput").value;

let rev="";

for(let i=word.length-1;i>=0;i--){

rev+=word[i];

}

if(word===rev)

document.getElementById("palResult").innerHTML="Palindrome";

else

document.getElementById("palResult").innerHTML="Not Palindrome";

}

function analyzeNumber(){

let num=Number(document.getElementById("numInput").value);

let result="";

if(num>0)result+="Positive<br>";
else if(num<0)result+="Negative<br>";
else result+="Zero<br>";

if(num%2===0)result+="Even";
else result+="Odd";

document.getElementById("numResult").innerHTML=result;

let loop="";

for(let i=1;i<=num;i++){

loop+=i+" ";

}

document.getElementById("loopResult").innerHTML=loop;

}

function validateLogin(){

let user=document.getElementById("username").value;

let pass=document.getElementById("password").value;

if(user==="admin" && pass==="12345")

document.getElementById("loginResult").innerHTML="Login Successful";

else

document.getElementById("loginResult").innerHTML="Invalid Credentials";

}