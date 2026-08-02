import { prisma } from '../config/prismaClient';

interface NewTask {
  title: string;
}

interface UpdateTask {
  title?: string;
  completed?: boolean;
}

class TaskService {
  create = async (data: NewTask) => {
    const newTask = await prisma.task.create({
      data: {
        title: data.title,
        completed: false,
      },
    });

    return newTask;
  };

  getAll = async () => {
    const tasks = await prisma.task.findMany();
    return tasks;
  };

  getById = async (id: number) => {
    const task = await prisma.task.findUnique({
      where: { id },
    });

    return task;
  };

  update = async (id: number, data: UpdateTask) => {
    try {
      const updatedTask = await prisma.task.update({
        where: { id },
        data: {
          ...(data.title !== undefined && { title: data.title }),
          ...(data.completed !== undefined && { completed: data.completed }),
        },
      });

      return updatedTask;
    } catch (error) {
      return undefined;
    }
  };

  delete = async (id: number) => {
    try {
      await prisma.task.delete({
        where: { id },
      });

      return true;
    } catch (error) {
      return false;
    }
  };
}

export { TaskService };