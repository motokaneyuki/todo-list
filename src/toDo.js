export let projects = [];

export class Project {
    constructor (projectTitle) {
        this.projectTitle = projectTitle;
        this.toDoItems = [];
    }

    add (newToDo) {
        this.toDoItems.push(newToDo);
    }
}

export class ToDo {
    constructor (title, 
        description, 
        dueDate, 
        priority, 
        checklist) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.checklist = checklist;
    }

    edit (toDo, key, newInfo) {
        toDo[key] = newInfo;
    }
}

function createProject (projectTitle) {
    projects.push(new Project(projectTitle));
}

function createTask (title, description, dueDate, priority, checklist, projectTitle) {
    const newTask = new ToDo(title, description, dueDate, priority, checklist);
    for (let i = 0; i < projects.length; i++) {
        if (projects[i].projectTitle === projectTitle){
            return projects[i].add(newTask);
        }
    }
}

// for testing purposes:

createProject('default');
createProject('school');

createTask('lunch', 'eat with colleagues', 'january 1', 'high', false, 'default');
createTask('homework', 'need to finish soon', 'feb 3', 'high', true, 'default');