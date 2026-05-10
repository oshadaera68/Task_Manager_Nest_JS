import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskStatus } from './enums/task-status.enum';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }

  // @Get()
  // findAll(@Query('search') search?: string) {
  //   return this.tasksService.findAll(search);
  // }

  // @Get()
  // findAll(
  //   @Query('search') search?: string,
  //   @Query('completed') completed?: string,
  // ) {
  //   return this.tasksService.findAll(search, completed);
  // }

  @Get()
  findAll(
    @Query('search') search?: string,
    @Query('status') status?: TaskStatus,
  ) {
    return this.tasksService.findAll(search, status);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tasksService.findOne(Number(id));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksService.update(Number(id), updateTaskDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tasksService.remove(Number(id));
  }
}
