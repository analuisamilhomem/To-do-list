// src/controllers/TaskController.ts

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

  findById = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const task = taskService.findById(id);

    if (!task) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }

    return res.status(200).json(task);
  };

  update = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const title = req.body.title;
    const completed = req.body.completed;

    const updatedTask = taskService.update(id, { title, completed });

    if (!updatedTask) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }

    return res.status(200).json(updatedTask);
  };

  delete = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const deleted = taskService.delete(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }

    return res.status(204).send();
  };
}

export { TaskController };