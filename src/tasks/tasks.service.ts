import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
  private tasks: any[] = [];
  getTasks(): any[] {
    return this.tasks;
  }

  getOneTask(id: string): any {
    const value = Number(id);
    const foundTask = this.tasks.find((task) => task.id === value);

    if (!foundTask) {
      return new NotFoundException('Task not found');
    }
    return foundTask;
  }

  createTask(task: CreateTaskDto): CreateTaskDto {
    this.tasks.push({ id: this.tasks.length + 1, ...task });
    return task;
  }

  updateTask(task: UpdateTaskDto): string {
    return `Tarea actualizada`;
  }

  patchTask(): string {
    return 'Tarea actualizada parcialmente';
  }

  deleteTask(): string {
    return 'Tarea eliminada';
  }
}
