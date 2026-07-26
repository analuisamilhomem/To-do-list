import { Request, Response } from 'express';
import { TaskService } from '../services/TaskService';

const taskService = new TaskService();

class TaskController {
  create = (req: Request, res: Response) => {
    const title = req.body.title;

    const newTask = taskService.create({ title });

    return res.status(201).json(newTask);
  };

  list = (req: Request, res: Response) => {
    const tasks = taskService.list();

    return res.status(200).json(tasks);
  };
}

export { TaskController };