const buttonE1=document.querySelectorAll("button")
const resultE1=document.getElementById("result")
for(let i=0;i<buttonE1.length;i++){
    buttonE1[i].addEventListener("click",()=>{
     let  buttonvalue=buttonE1[i].textContent;
        if(buttonvalue==="clear"){
            clearresult();
        }else if(buttonvalue==="="){
            calculateresult();
        }else {
            appendvalue(buttonvalue);
        }
    });
}
function clearresult (){
     resultE1.value="";
}
function calculateresult(){
    try{

        resultE1.value=eval(resultE1.value);
    }catch{
        resultE1.value="error";
    }
}
function appendvalue(buttonvalue){
    resultE1.value=resultE1.value+buttonvalue;

}