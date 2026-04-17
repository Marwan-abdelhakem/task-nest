import { IsNotEmpty } from 'class-validator';

export class CreateTaskDto {
    @IsNotEmpty({ message: 'is required' })
    title: string;

    @IsNotEmpty()
    description: string;
}