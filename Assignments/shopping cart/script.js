const items = document.querySelectorAll("h3")
const prices = document.querySelectorAll("input")
let display = document.getElementById("display")
let total = document.getElementById("total")
function addtocart(event) {
   let row=  document.createElement("tr")
   document.body.append(row)
   let parent = event.currentTarget.parentElement
   let item = document.createElement("td")
   item.textContent = parent.querySelector("h3").textContent
   let price = document.createElement("td")
   price.className = "costs"
   price.textContent = parent.querySelector("input").value
   let remove = document.createElement("button")
   remove.id = "remove"
   remove.textContent = "Delete from cart"
   
   
    row.append(item)
    row.append(price)
    row.append(remove)
    let costs = document.querySelectorAll(".costs")
    let tot = 0;
    for(let i = 0;i<costs.length;i++){
        tot+=Number(costs[i].textContent)
    }
    total.textContent = `Total: $${tot}`
    remove.onclick = ()=>{
        row.remove()
        let remainingCosts = document.querySelectorAll(".costs")
        let newtot = 0
        for(let i = 0;i<remainingCosts.length;i++){
            newtot+=Number(costs[i].textContent)
        }
        total.textContent = `Total: $${newtot}`
    }
    
    total.textContent = `Total: $${tot}`
}
