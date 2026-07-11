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
        checklist,
        id) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.checklist = checklist;
        this.id = id;
    }

    toggleCheckmark () {
        if (this.checklist === true) {
            this.checklist = false;
        } else {
            this.checklist = true;
        }
    }
}

export function createProject (projectTitle) {
    projects.push(new Project(projectTitle));
}

export function createTask (title, description, dueDate, priority, checklist, projectIndex) {
    const id = crypto.randomUUID();
    const newTask = new ToDo(title, description, dueDate, priority, checklist, id);
    return projects[projectIndex].add(newTask);
}

// for testing purposes:

createProject('default');
createProject('school');

createTask('lunch', 'eat with colleagues', 'january 1', 'high', false, 0);