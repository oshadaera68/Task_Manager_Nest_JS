import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskStatus } from './enums/task-status.enum';
import { Task } from './task.interface';

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Learn NestJS',
      status: TaskStatus.OPEN,
    },
  ];

  create(createTaskDto: CreateTaskDto) {
    const newTask = {
      id: this.tasks.length + 1,
      title: createTaskDto.title,
      status: TaskStatus.OPEN,
    };

    this.tasks.push(newTask);

    return newTask;
  }

  // findAll(search?: string) {
  //   if (!search) {
  //     return this.tasks;
  //   }

  //   return this.tasks.filter((task) =>
  //     task.title.toLowerCase().includes(search.toLowerCase()),
  //   );
  // }

  findAll(search?: string, status?: TaskStatus) {
    let filteredTasks = this.tasks;

    if (search) {
      filteredTasks = filteredTasks.filter((task) =>
        task.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (status) {
      filteredTasks = filteredTasks.filter((task) => task.status === status);
    }

    return filteredTasks;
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
