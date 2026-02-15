let btn = document.querySelector("button");  
let input = document.querySelector("input");
let ul = document.querySelector("ul");
btn.addEventListener("click",function(){
    let item = document.createElement("li");
    item.innerText = input.value;
    ul.appendChild(item);
    
    
    let deletebtn = document.createElement("button");
    deletebtn.innerText = "delete";
    deletebtn.classList.add("delete");
    item.appendChild(deletebtn);
    input.value = "";

})

ul.addEventListener("click",function(event){
    if(event.target.nodeName === "BUTTON"){
        let listItem = event.target.parentElement;
        listItem.remove();
        console.log("deleted");
    }
})