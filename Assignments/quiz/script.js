class question{
    constructor(question,options,answer){
        this.question = question
        this.options = options
        this.answer = answer
    }
}
let question1 = new question("what is the capital of Nigeria",["lagos","Abuja","Kaduna","Oyo"],"Abuja")
let question2 = new question("how many continents do we have?",[7,2,9,"we don't have continents"],7)
let question3 = new question("who is the current president of the USA?",["Barrack Obama","Donald Trump","Osama bin Laden","Jeffrey Epstein"],"Donald Trump")
let question4 = new question("what is 3 * 3",[6,7,9,0],9)
let question5 = new question("which artist's song has the most streams on spotify?",["The weeknd","Taylor swift","Future","Ariana Grande"],"The weeknd")
let display = document.getElementById("questions")
let options = document.querySelectorAll("li")
let questions = [question1,question2,question3,question4,question5]

let i = 0
display.textContent = questions[i].question
for(let k = 0;k<options.length;k++){
    options[k].textContent = questions[i].options[k]
    options[k].addEventListener("click",submit)
}
let score = 0
function submit(event){
    if(event.currentTarget.textContent == questions[i].answer){
        event.currentTarget.style.backgroundColor = "green"
        event.currentTarget.style.color = "white"
        score++
    }
    else{
        event.currentTarget.style.backgroundColor = "red"
        event.currentTarget.style.color = "white"
    }
    for(let k = 0;k<options.length;k++){
        options[k].style.pointerEvents = "none"
    }
}

function next(event){
    i++
    if(i<questions.length){
        display.textContent = questions[i].question
        for(let k = 0;k<options.length;k++){
        options[k].textContent = questions[i].options[k]
        options[k].style.backgroundColor = ""
        options[k].style.color = "black"
        options[k].style.pointerEvents = "auto"
        }
    }
    if(i==questions.length)[
        display.textContent = `You scored ${score}`
    ]
}

function previous(event){
   
    if(i>0){
         i--
        display.textContent = questions[i].question
        for(let k = 0;k<options.length;k++){
        options[k].textContent = questions[i].options[k]
        options[k].style.backgroundColor = ""
        options[k].style.color = "black"
        options[k].style.pointerEvents = "auto"
        }
    }
}
