import "./styles.css";
import { projects, createProject, createTask, toggleCheckmark } from "./toDo.js";

const listContainer = document.querySelector('.listContainer');
const sidebar = document.querySelector('.sidebar');
const form = document.querySelector('form');
const taskDialog = document.querySelector('#taskDialog');
const newProject = document.createElement('button');
const addToDo = document.createElement('button');
const submitButton = document.querySelector('.submitButton');

const listArea = document.createElement('div');
const projectList = document.createElement('div');

listArea.classList.add('listArea');
newProject.classList.add('newProjectButton');
addToDo.classList.add('addToDo');
projectList.classList.add('projectList');

newProject.textContent = '+ create new project';
addToDo.textContent = '+ add task';

listContainer.appendChild(listArea);
sidebar.appendChild(projectList);
sidebar.appendChild(newProject);

let currentProjectIndex = 0;

// render functions :

function displayScreen(currentProjectIndex) {
    displayProjects(projects);
    displayToDoList(currentProjectIndex);
}

function displayProjects (projects) {
    clear(projectList);

    projects.forEach( project => {
        const projectTitle = document.createElement('button');
        projectTitle.classList.add('projectButton');
        projectTitle.textContent = '# ' + project.projectTitle;
        projectList.appendChild(projectTitle);

        if (project === projects[currentProjectIndex]){
            projectTitle.classList.add('selected');
        }
    })
}

function displayToDoList (currentProjectIndex) {
    clear(listArea);
    const currentProject = projects[currentProjectIndex];
    
    currentProject.toDoItems.forEach( item => {
        const toDo = document.createElement('div');
        toDo.classList.add('toDo');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = item.checklist;
        checkbox.id = item.id;
        toDo.appendChild(checkbox);

        ['title', 'description', 'dueDate', 'priority', 'edit', 'delete'].forEach( descriptor => {
            if (descriptor === 'edit') {
                const editButton = document.createElement('button');
                editButton.classList.add('editButton');
                editButton.textContent = 'EDIT';
                toDo.appendChild(editButton);
            }
            if (descriptor === 'delete') {
                const deleteButton = document.createElement('button');
                deleteButton.classList.add('deleteButton');
                deleteButton.textContent = 'DELETE';
                toDo.appendChild(deleteButton);
            }

            const toDoDetail = document.createElement('div');
            toDoDetail.classList.add(descriptor);
            toDoDetail.textContent = item[descriptor];
            toDo.appendChild(toDoDetail);
        })

        listArea.appendChild(toDo);

        checkbox.addEventListener('change', (e) => {
            const targetID = e.target.id;
            const toDoItem = projects[currentProjectIndex].toDoItems.find((item) => item.id === targetID);
            toDoItem.toggleCheckmark();
        })
    });

    listArea.appendChild(addToDo);
}

// interactions

function getFormData(){
    const title = document.querySelector('#title').value;
    const description = document.querySelector('#description').value;
    const dueDate = document.querySelector('#dueDate').value;
    const priority = document.querySelector('#priority').value;
    createTask(title, description, dueDate, priority, false, currentProjectIndex);
    taskDialog.close();
}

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
        currentProjectIndex = projects.length - 1;
        displayScreen(currentProjectIndex);
    })
}

function clear(element) {
    element.replaceChildren();
}

projectList.addEventListener('click', (e) => {
    e.preventDefault();
    const target = e.target;
    const index = Array.from(target.parentElement.children).indexOf(target);
    currentProjectIndex = index;
    displayScreen(currentProjectIndex);
})

newProject.addEventListener('click', (e) => {
    replaceProjectButtonToInput(e.target);
})

addToDo.addEventListener('click', (e) => {
    e.preventDefault();
    form.reset();
    taskDialog.showModal();
})

submitButton.addEventListener('click', (e) => {
    e.preventDefault();
    getFormData();
    displayScreen(currentProjectIndex);
})

// Initialization 
displayScreen(currentProjectIndex);