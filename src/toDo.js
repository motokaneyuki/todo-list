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
}

export function createProject (projectTitle) {
    projects.push(new Project(projectTitle));
}

export function createTask (title, description, dueDate, priority, checklist, projectIndex) {
    const newTask = new ToDo(title, description, dueDate, priority, checklist);
    return projects[projectIndex].add(newTask);
}

// for testing purposes:

createProject('default');
createProject('school');

createTask('lunch', 'eat with colleagues', 'january 1', 'high', false, 0);
// createTask('homework', 'need to finish soon', 'feb 3', 'high', true, 'school');