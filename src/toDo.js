export class Project {
    constructor (projectTitle, toDoItems) {
        this.projectTitle = projectTitle;
        this.toDoItems = [toDoItems];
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

// for testing purposes:
const testing = new ToDo('lunch', 'eat with colleagues', 'january 1', 'high', false);
const testingTwo = new ToDo('class', 'attend class', 'january 2', 'low', false);
const defaultProject = new Project('default', testing);
defaultProject.add(testingTwo);

const projectTest = new Project('test');
projectTest.add(testing);
projects.push(projectTest);
projects.push(projectTest);


export let projects = [defaultProject];