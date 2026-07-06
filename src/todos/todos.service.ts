import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './entities/todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private todoRepository: Repository<Todo>,
  ) {}

  // 1. CREATE: Menambah todo baru
  async create(createTodoDto: CreateTodoDto): Promise<Todo> {
    const todo = this.todoRepository.create(createTodoDto);
    return this.todoRepository.save(todo);
  }

  // 2. READ ALL: Mendapatkan semua todo (dengan dukungan filter completed)
  async findAll(completed?: boolean): Promise<Todo[]> {
    if (completed !== undefined) {
      return this.todoRepository.find({ where: { completed } });
    }
    return this.todoRepository.find();
  }

  // 3. READ ONE: Mendapatkan todo berdasarkan ID dengan penanganan error 404
  async findOne(id: number): Promise<Todo> {
    const todo = await this.todoRepository.findOneBy({ id });
    if (!todo) {
      // Akan menghasilkan respons HTTP 404 Not Found
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    return todo;
  }

  // 4. UPDATE: Memperbarui todo
  async update(id: number, updateTodoDto: UpdateTodoDto): Promise<Todo> {
    await this.findOne(id); // Pastikan data ada dulu, kalau tidak akan dilempar 404
    await this.todoRepository.update(id, updateTodoDto);
    return this.findOne(id); // Kembalikan data terbaru
  }

  // 5. DELETE: Menghapus todo
  async delete(id: number): Promise<{ message: string }> {
    const result = await this.todoRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    return { message: `Todo with ID ${id} successfully deleted` };
  }
}