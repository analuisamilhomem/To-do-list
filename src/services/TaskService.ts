interface Task {
  id: string;
  title: string;
  completed: boolean;
}

interface NewTask {
  title: string;
}

const tasks: Task[] = [];

class TaskService {
  create = (data: NewTask): Task => {
    const newTask: Task = {
      id: Math.random().toString(),
      title: data.title,
      completed: false,
    };

    tasks.push(newTask);
    return newTask;
  };

  list = (): Task[] => {
    return tasks;
  };
}

export { TaskService };