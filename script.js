let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

displayTasks();

function addTask(){

 let task =
 document.getElementById("taskInput").value;

 tasks.push(task);

 localStorage.setItem(
 "tasks",
 JSON.stringify(tasks)
 );

 displayTasks();
}

function displayTasks(){

 let list =
 document.getElementById("taskList");

 list.innerHTML="";

 tasks.forEach(task=>{

  let li =
  document.createElement("li");

  li.textContent=task;

  list.appendChild(li);

 });

}
const products = [

 {name:"Phone",price:8000},

 {name:"Laptop",price:50000},

 {name:"Watch",price:2000}

];

displayProducts(products);

function displayProducts(items){

 let div =
 document.getElementById("products");

 div.innerHTML="";

 items.forEach(item=>{

  div.innerHTML +=
  `<p>${item.name} - ₹${item.price}</p>`;

 });

}

function showCheap(){

 let cheapProducts =
 products.filter(
 item => item.price < 10000
 );

 displayProducts(cheapProducts);

}