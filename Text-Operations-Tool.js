const inputElement=document.getElementById("input");
const resultPara=document.getElementsByClassName("Result")[0];

const upperCase=()=>{
    resultPara.innerText=inputElement.value.toUpperCase();
}
const lowerCase=()=>{
    resultPara.innerText=inputElement.value.toLowerCase();
}
const reverse=()=>{
     resultPara.innerText=inputElement.value.split("").reverse().join("");
}
const textLength=()=>{
    resultPara.innerText=`length ${inputElement.value.length}`
}
const WordCount=()=>{
    const words=inputElement.value.split(" ");
    resultPara.innerText=`Words Count ${words.length}`
}
const Clear=()=>{
    inputElement.value="";
    resultPara.innerText="Result Will Be Display Here ....";
}