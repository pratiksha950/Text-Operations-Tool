const inputElement=document.getElementById("input");
const resultPara=document.getElementsByClassName("Result")[0];

const upperCase=()=>{}
const lowerCase=()=>{}
const reverse=()=>{}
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