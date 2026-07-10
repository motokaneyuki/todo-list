import "./styles.css";
import { Project, ToDo, projects } from "./toDo.js";

const listContainer = document.querySelector('.listContainer');
const listArea = document.createElement('div');
listArea.classList.add('listArea');
listContainer.appendChild(listArea);

const sidebar = document.querySelector('.sidebar');
const projectList = document.createElement('div');
projectList.classList.add('projectList');
sidebar.appendChild(projectList);

// Display projects
function displayProjects () {
    projects.forEach( project => {
        const projectTitle = document.createElement('button');
        projectTitle.classList.add('projectButton');
        projectTitle.textContent = '# ' + project.projectTitle;
        projectList.appendChild(projectTitle);
    })
}

// Display to dos
function displayToDoList (projectIndex) {
    projects[projectIndex].toDoItems.forEach( item => {
        const toDo = document.createElement('div');
        toDo.classList.add('toDo');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox'
        toDo.appendChild(checkbox);

        const descriptors = ['title', 'description', 'dueDate', 'priority'];
        descriptors.forEach( descriptor => {
            
            const toDoDetail = document.createElement('div');
            toDoDetail.classList.add(descriptor);
            toDoDetail.textContent = item[descriptor];
            toDo.appendChild(toDoDetail);
        })

        listArea.appendChild(toDo);
    });
}

displayProjects();
displayToDoList(0);