interface Task {
  id: number;
  title: string;
  completed: boolean;
}

interface NewTask {
  title: string;
}

interface UpdateTask {
  title?: string;
  completed?: boolean;
}

const tasks: Task[] = [];

class TaskService {
  create = (data: NewTask): Task => {
    const newTask: Task = {
      id: Math.random(),
      title: data.title,
      completed: false,
    };

    tasks.push(newTask);
    return newTask;
  };

  list = (): Task[] => {
    return tasks;
  };

  findById = (id: number): Task | undefined => {
    const task = tasks.find((task) => task.id === id);
    return task;
  };

  update = (id: number, data: UpdateTask): Task | undefined => {
    const task = tasks.find((task) => task.id === id);

    if (!task) {
      return undefined;
    }

    if (data.title !== undefined) {
      task.title = data.title;
    }

    if (data.completed !== undefined) {
      task.completed = data.completed;
    }

    return task;
  };

  delete = (id: number): boolean => {
    const index = tasks.findIndex((task) => task.id === id);

    if (index === -1) {
      return false;
    }

    tasks.splice(index, 1);
    return true;
  };
}

export { TaskService };