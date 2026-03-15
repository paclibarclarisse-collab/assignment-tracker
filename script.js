const form=document.getElementById("taskForm");
const list=document.getElementById("taskList");
const search=document.getElementById("search");

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

/* ADD TASK */

if(form){
form.addEventListener("submit",function(e){

e.preventDefault();

let title=document.getElementById("title").value;
let subject=document.getElementById("subject").value;
let date=document.getElementById("date").value;

let task={title,subject,date};

tasks.push(task);

localStorage.setItem("tasks",JSON.stringify(tasks));

alert("Assignment Saved!");

form.reset();

});
}

/* DISPLAY TASKS */

function displayTasks(filter=""){

if(!list)return;

list.innerHTML="";

tasks
.filter(t=>t.title.toLowerCase().includes(filter.toLowerCase()))
.forEach((task,index)=>{

let card=document.createElement("div");

card.className="task-card";

card.innerHTML=`
<h3>${task.title}</h3>
<p>📚 ${task.subject}</p>
<p>📅 ${task.date}</p>
<button onclick="deleteTask(${index})">Delete</button>
`;

list.appendChild(card);

});

}

/* DELETE TASK */

function deleteTask(index){

tasks.splice(index,1);

localStorage.setItem("tasks",JSON.stringify(tasks));

displayTasks();

}

/* SEARCH */

if(search){
search.addEventListener("input",e=>{
displayTasks(e.target.value);
});
}

displayTasks();