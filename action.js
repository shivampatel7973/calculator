function add(value){
    document.getElementById("inputbox").value += value;
}
function clearScreen(){
    document.getElementById("inputbox").value = "";
}
function del(){
    let current=document.getElementById("inputbox").value
    document.getElementById("inputbox").value = current.slice(0,-1);
    
}
function appendValue(value){
    document.getElementById("inputbox").value+=value
}
function calculate(){
    let expression=document.getElementById("inputbox").value;
    document.getElementById("inputbox").value=eval(expression);
}
