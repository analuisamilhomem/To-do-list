// src/routes/task.routes.ts

import { Router } from 'express';
import { TaskController } from '../controllers/TaskController';

const taskRoutes = Router();
const taskController = new TaskController();

taskRoutes.post('/', taskController.create);
taskRoutes.get('/', taskController.list);
taskRoutes.get('/:id', taskController.findById);
taskRoutes.put('/:id', taskController.update);
taskRoutes.delete('/:id', taskController.delete);

export { taskRoutes };