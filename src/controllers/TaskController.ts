import { Request, Response } from 'express';
import { TaskService } from '../services/TaskService';

const taskService = new TaskService();

class TaskController {
  create = async (req: Request, res: Response) => {
    const title = req.body.title;

    const newTask = await taskService.create({ title });

    return res.status(201).json(newTask);
  };

  list = async (req: Request, res: Response) => {
    const tasks = await taskService.getAll();

    return res.status(200).json(tasks);
  };

  findById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const task = await taskService.getById(id);

    if (!task) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }

    return res.status(200).json(task);
  };

  update = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const title = req.body.title;
    const completed = req.body.completed;

    const updatedTask = await taskService.update(id, { title, completed });

    if (!updatedTask) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }

    return res.status(200).json(updatedTask);
  };

  delete = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const deleted = await taskService.delete(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }

    return res.status(204).send();
  };
}

export { TaskController };