import { Injectable } from '@nestjs/common';
import { Task, TaskStatus } from './task.model';
import { v4 as uuid } from 'uuid';

@Injectable()
export class TasksService {
    private tasks: Task[] = [];

    findAll(): Task[] {
        return this.tasks;
    }

    findOne(id: string): Task {
        return this.tasks.find((task) => task.id === id);
    }

    create(title: string, description: string): Task {
        const task: Task = {
            id: uuid(),
            title,
            description,
            status: TaskStatus.OPEN,
        };
        this.tasks.push(task);
        return task;
    }

    // ضيف دي كمان عشان تكمل الـ CRUD
    updateStatus(id: string, status: TaskStatus): Task {
        const task = this.findOne(id);
        task.status = status;
        return task;
    }

    remove(id: string): void {
        this.tasks = this.tasks.filter((task) => task.id !== id);
    }
}