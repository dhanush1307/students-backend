import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { StudentsService } from './students.service';
import { Student } from './student.entity';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  getAll() {
    return this.studentsService.findAll();
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.studentsService.findOne(+id);
  }

  @Post()
  create(@Body() student: Student) {
    return this.studentsService.create(student);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() student: Student) {
    return this.studentsService.update(+id, student);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.studentsService.remove(+id);
  }
}