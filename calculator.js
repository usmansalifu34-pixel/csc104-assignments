const but = document.getElementsByName("button");
const display = document.getElementById("display")
function addtodisplay(input){
    display.value +=input
} 
function cleardisplay(){
    display.value = ""
}
function calculate(){
    try{
        display.value = eval(display.value)
    }
    catch(error){
        display.value = "Nigga what? 🤨"
    }
}
function rem(){
    display.value.pop()
}