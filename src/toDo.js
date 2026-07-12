export class Project {
    constructor (projectTitle, toDoItems) {
        this.projectTitle = projectTitle;
        this.toDoItems = toDoItems || [];
    }

    add (newToDo) {
        this.toDoItems.push(newToDo);
        // localStorage.setItem('projects', JSON.stringify(projects));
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
        // localStorage.setItem('projects', JSON.stringify(projects));
    }

    updateValue (title, description, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        // localStorage.setItem('projects', JSON.stringify(projects));
    }
}

export let projects = JSON.parse(localStorage.getItem('projects') || "[]");
projects = projects.map((p) => {
    const items = p.toDoItems.map((i) => {
        return new ToDo(i.title, i.description, i.dueDate, i.priority, i.checklist, i.id)
    })
    return new Project(p.projectTitle, items)
})


export function createProject (projectTitle) {
    projects.push(new Project(projectTitle));
    localStorage.setItem('projects', JSON.stringify(projects));
}

export function createTask (title, description, dueDate, priority, checklist, projectIndex) {
    const id = crypto.randomUUID();
    const newTask = new ToDo(title, description, dueDate, priority, checklist, id);
    return projects[projectIndex].add(newTask);
}

// for testing purposes:

if (projects.length === 0) {
    createProject('default');
    createProject('school');

    createTask('lunch', 'eat with friends', '2026-07-9', 'medium', true, 0);
    createTask('dance lesson', 'hiphop', '2026-07-4', 'low', false, 0);
    createTask('homework', 'gotta finish soon!!', '2026-07-1', 'high', false, 1);
}