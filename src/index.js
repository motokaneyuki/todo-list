import "./styles.css";
import { Project, ToDo, projects, createProject, createTask } from "./toDo.js";

const listContainer = document.querySelector('.listContainer');
const listArea = document.createElement('div');
listArea.classList.add('listArea');
listContainer.appendChild(listArea);

const sidebar = document.querySelector('.sidebar');
const projectList = document.createElement('div');
projectList.classList.add('projectList');
sidebar.appendChild(projectList);

// render functions :

function displayScreen(projectIndex) {
    displayProjects(projects);
    displayToDoList(projectIndex);
    displayNewProjectButton();
}

function displayProjects (projects) {
    clear(projectList);

    projects.forEach( project => {
        const projectTitle = document.createElement('button');
        projectTitle.classList.add('projectButton');
        projectTitle.textContent = '# ' + project.projectTitle;
        projectList.appendChild(projectTitle);
    })
}

function displayToDoList (projectIndex) {
    clear(listArea);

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

function displayNewProjectButton () {
    const newProject = document.createElement('button');
    newProject.classList.add('newProjectButton');
    newProject.textContent = '+ create new project';
    sidebar.appendChild(newProject);

    newProject.addEventListener('click', (e) => {
        replaceProjectButtonToInput(e.target);
    })
}

// interactions

function replaceProjectButtonToInput(button) {
    const input = document.createElement('input');
    input.classList.add('projectInput');
    input.type = 'text';
    input.placeholder = 'type project name here...';
    button.replaceWith(input);
    input.focus();

    input.addEventListener('change', (e) => {
        const inputValue = e.target.value;
        input.replaceWith(button);
        createProject(inputValue);
        switchProject(projects.length -1);
    })
}

function switchProject(index) {
    displayProjects(projects);
    displayToDoList(index);
}

function clear(element) {
    element.replaceChildren();
}

projectList.addEventListener('click', (e) => {
    e.preventDefault();
    const target = e.target;
    const index = Array.from(target.parentElement.children).indexOf(target);
    displayToDoList(index);
})

// Initialization 
displayScreen(0);