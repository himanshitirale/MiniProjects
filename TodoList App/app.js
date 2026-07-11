let btn = document.querySelector('button');
let ul = document.querySelector('ul');
let input = document.querySelector('input');


btn.addEventListener("click",function(){
    let item = document.createElement('li');
    item.innerText = input.value;

    let dltBtn = document.createElement('button');
    dltBtn.classList.add("delete");
    dltBtn.innerText = "Done";
    item.appendChild(dltBtn);

    console.log(input.value ,"added");
    input.value="";
    ul.appendChild(item);
});

let dltBtns = document.querySelectorAll('.delete');


ul.addEventListener("click",function(event){
  if (event.target.classList.contains("delete")) {
  let listItem = event.target.parentElement;
  listItem.classList.toggle("completed");
}
});
input.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    btn.click();
  }
});


