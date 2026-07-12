import "./styles.css";
import { projects, createProject, createTask } from "./toDo.js";

export default function () {
    const listContainer = document.querySelector('.listContainer');
    const sidebar = document.querySelector('.sidebar');
    const form = document.querySelector('form');
    const taskDialog = document.querySelector('#taskDialog');
    const inputTitle = document.querySelector('#title');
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

    // render functions 

    function displayScreen(currentProjectIndex) {
        displayProjects();
        displayToDoList(currentProjectIndex);
    }

    function displayProjects () {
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
        
        currentProject.toDoItems.forEach( (item, index) => {
            const toDo = document.createElement('div');
            toDo.classList.add('toDo');

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = item.checklist;
            checkbox.id = item.id;
            toDo.appendChild(checkbox);

            ['title', 'description', 'dueDate', 'priority', 'edit', 'delete'].forEach( descriptor => {
                if (descriptor === 'edit') {
                    addEditButton(toDo, item.id, index);
                }
                if (descriptor === 'delete') {
                    addDeleteButton(toDo, item.id);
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
                localStorage.setItem('projects', JSON.stringify(projects));
            })
        });

        listArea.appendChild(addToDo);
    }

    //for delete and edit buttons :

    function addEditButton(appendLocation, id, index) {
        const editButton = document.createElement('button');
        editButton.classList.add('editButton');
        editButton.dataset.id = id;
        editButton.dataset.index = index;
        editButton.textContent = 'EDIT';
        appendLocation.appendChild(editButton);
    }

    function addDeleteButton(appendLocation, id) {
        const deleteButton = document.createElement('button');
        deleteButton.classList.add('deleteButton');
        deleteButton.dataset.id = id;
        deleteButton.textContent = 'DELETE';
        appendLocation.appendChild(deleteButton);
    }

    listArea.addEventListener('click', (e) => {
        if (e.target.matches('button.deleteButton')) {
            const targetID = e.target.dataset.id;
            const updatedToDos = projects[currentProjectIndex].toDoItems.filter((item) => item.id !== targetID);
            projects[currentProjectIndex].toDoItems = updatedToDos;
            localStorage.setItem('projects', JSON.stringify(projects))
            displayScreen(currentProjectIndex);
        }
        if (e.target.matches('button.editButton')) {
            const targetID = e.target.dataset.id;

            const editedTodo = projects[currentProjectIndex].toDoItems.find((item) => item.id === targetID);

            taskDialog.dataset.status = 'editing';
            taskDialog.dataset.id = targetID;
            taskDialog.showModal();
            fillFormWithEditedData(editedTodo);
        }
    })

    // interactions

    function getFormData(){
        const title = document.querySelector('#title').value;
        const description = document.querySelector('#description').value;
        const dueDate = document.querySelector('#dueDate').value;
        const priority = document.querySelector('#priority').value;
        return {title, description, dueDate, priority}
    }

    function fillFormWithEditedData(editedTodo){
        const title = document.querySelector('#title');
        const description = document.querySelector('#description');
        const dueDate = document.querySelector('#dueDate');
        const priority = document.querySelector('#priority');
        title.value = editedTodo.title;
        description.value = editedTodo.description;
        dueDate.value = editedTodo.dueDate;
        priority.value = editedTodo.priority;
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
            localStorage.setItem('projects', JSON.stringify(projects));
            const updatedProjects = JSON.parse(localStorage.getItem('projects'));
            currentProjectIndex = updatedProjects.length - 1;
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
        inputTitle.focus();
    })

    submitButton.addEventListener('click', (e) => {
        e.preventDefault();
        if (taskDialog.dataset.status !== 'editing'){
            const data = getFormData();
            if (data.title === '') return alert('Please enter a title');

            createTask(data.title, data.description, data.dueDate, data.priority, false, currentProjectIndex);
            localStorage.setItem('projects', JSON.stringify(projects));
            taskDialog.close();
            displayScreen(currentProjectIndex);
        } else {
            taskDialog.dataset.status = '';
            const data = getFormData();
            const id = taskDialog.dataset.id;
            const toDo = projects[currentProjectIndex].toDoItems.find((item) => item.id === id);
            toDo.updateValue(data.title, data.description, data.dueDate, data.priority);
            localStorage.setItem('projects', JSON.stringify(projects));
            taskDialog.close();
            displayScreen(currentProjectIndex);
        }
    })

    // Initialization 
    displayScreen(currentProjectIndex);
}
