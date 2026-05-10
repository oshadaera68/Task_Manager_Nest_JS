import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  private tasks = [
    {
      id: 1,
      title: 'Learn NestJS',
      completed: false,
    },
  ];

  create(createTaskDto: CreateTaskDto) {
    const newTask = {
      id: this.tasks.length + 1,
      title: createTaskDto.title,
      completed: false,
    };

    this.tasks.push(newTask);

    return newTask;
  }

  findAll() {
    return this.tasks;
  }

  findOne(id: number) {
    return this.tasks.find((task) => task.id === id);
  }

  update(id: number, updateTaskDto: UpdateTaskDto) {
    const task = this.tasks.find((task) => task.id === id);

    if (!task) {
      return { message: 'Task not found' };
    }

    Object.assign(task, updateTaskDto);

    return task;
  }

  remove(id: number) {
    const index = this.tasks.findIndex((task) => task.id === id);

    if (index === -1) {
      return { message: 'Task not found' };
    }

    const deletedTask = this.tasks[index];

    this.tasks.splice(index, 1);

    return {
      message: 'Task deleted',
      task: deletedTask,
    };
  }
}
