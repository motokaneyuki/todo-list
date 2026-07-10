import "./styles.css";
import { Project, ToDo, projects } from "./toDo.js";

const listContainer = document.querySelector('.listContainer');
const listArea = document.createElement('div');
listArea.classList.add('listArea');

// Display to dos
projects[0].toDoItems.forEach(item => {
    const toDo = document.createElement('div');
    toDo.classList.add('toDo');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox'
    toDo.appendChild(checkbox);

    const descriptors = ['title', 'description', 'dueDate', 'priority'];
    descriptors.forEach(descriptor => {
        
        const toDoDetail = document.createElement('div');
        toDoDetail.classList.add(descriptor);
        toDoDetail.textContent = item[descriptor];
        toDo.appendChild(toDoDetail);
    })

    listArea.appendChild(toDo);
});

listContainer.appendChild(listArea);