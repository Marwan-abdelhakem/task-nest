import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {
    constructor(
        @InjectRepository(Task)
        private tasksRepository: Repository<Task>,
    ) { }


    async getAllTasks(): Promise<Task[]> {
        return await this.tasksRepository.find();
    }

    async getTaskById(id: string): Promise<Task> {
        const found = await this.tasksRepository.findOneBy({ id });

        if (!found) {
            throw new NotFoundException(`not founded`);
        }

        return found;
    }

    async createTask(createTaskDto: CreateTaskDto): Promise<Task> {
        const { title, description } = createTaskDto;

        const task = this.tasksRepository.create({
            title,
            description,
            status: 'OPEN',
        });

        await this.tasksRepository.save(task);
        return task;
    }
}