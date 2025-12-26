import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { TaskService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('/tasks')
export class TaskController {
  tasksService: TaskService;

  constructor(taskService: TaskService) {
    this.tasksService = taskService;
  }

  @Get('/')
  getAllTasks(@Query() query: any): any[] {
    return this.tasksService.getTasks();
  }

  @Get('/:id')
  getOneTask(@Param() params: { id: string }): string {
    return this.tasksService.getOneTask(params.id);
  }

  @Post('/')
  @UsePipes(new ValidationPipe())
  createTask(@Body() task: CreateTaskDto) {
    return this.tasksService.createTask(task);
  }

  @Put('/:id')
  updateTask(@Body() task: UpdateTaskDto): string {
    return this.tasksService.updateTask(task);
  }

  @Delete('/')
  deleteTask(): string {
    return this.tasksService.deleteTask();
  }

  @Patch('/')
  patchTask(): string {
    return this.tasksService.patchTask();
  }
}
