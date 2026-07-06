import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodosController } from './todos.controller';
import { TodosService } from './todos.service';
import { Todo } from './entities/todo.entity'; // Pastikan path ini benar

@Module({
  // Mendaftarkan entity agar TypeORM bisa membuatkan tabel di database
  imports: [TypeOrmModule.forFeature([Todo])], 
  controllers: [TodosController],
  providers: [TodosService],
  exports: [TodosService], // Opsional, jika service ini mau dipakai di modul lain
})
export class TodosModule {}