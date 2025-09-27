document.addEventListener("DOMContentLoaded", ()=>{
   const storedTasks = JSON.parse(localStorage.getItem('tasks')) 

   if(storedTasks){
    storedTasks.forEach((task)=> tasks.push(task));
    updateTasksList();
    updateStats();

   }
})

let tasks = [];

const saveTasks = ()=> {
    localStorage.setItem('tasks', JSON.stringify(tasks))  
}

const addTask = () => {
    const taskInput = document.getElementById('taskInput');
    const text = taskInput.value.trim();
   
    if (text) {
        tasks.push({ text: text, completed: false });
        taskInput.value = ""; // clear input properly
        updateTasksList();
        updateStats();
        saveTasks();
    }
};

const toggleTastComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    updateTasksList(); // reflect change immediately
    updateStats();
    saveTasks();
};

const deleteTask = (index)=> {
    tasks.splice(index,1);
    updateTasksList();
    updateStats();
    saveTasks();
};

const editTask = (index)=> {
    const taskInput = document.getElementById("taskInput");
    taskInput.value = tasks[index].text;

    tasks.splice(index,1);
    updateTasksList();
    updateStats();
    saveTasks();
};

const updateStats = ()=>{
    const completedTasks = tasks.filter((task)=> task.completed).length;
    const totalTasks = tasks.length;
    const progress = (completedTasks / totalTasks) * 100;
    const progressBar = document.getElementById("progress");

    progressBar.style.width = `${progress}%`;

    document.getElementById(
        "numbers"
    ).innerText = `${completedTasks} / ${totalTasks}`;
    if(tasks.length && completedTasks === totalTasks) {
        blaskConfetti();
    }
 
};

const updateTasksList = () => {
    const taskList = document.getElementById("task-list");
    if (!taskList) {
        console.error("Element with ID 'task-list' not found.");
        return;
    }

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const listItem = document.createElement("li");

        listItem.innerHTML = `
        <div class="taskItem">
            <div class="task ${task.completed ? "completed" : ""}">
                <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""}/>
                <p>${task.text}</p>
            </div>
            <div class="icons">
                <img src="https://cdn-icons-png.flaticon.com/512/5996/5996831.png" onclick="editTask(${index})"/>
                <img src="https://toppng.com/uploads/preview/delete-circle-icon-11563655960vxqxj7ly3u.png" onclick="deleteTask(${index})"/>
            </div>
        </div>
        `;

        // Fix the typo here
        listItem.addEventListener("change", () => toggleTastComplete(index));
        taskList.append(listItem);
    });
};

document.getElementById('newTask').addEventListener('click', function (e) {
    e.preventDefault();
    addTask();
});

const blaskConfetti = ()=> {
    const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});
}
