import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './student.entity';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private studentsRepository: Repository<Student>,
  ) {}

  findAll() {
    return this.studentsRepository.find();
  }

  findOne(id: number) {
    return this.studentsRepository.findOneBy({ id });
  }

  create(student: Student) {
    return this.studentsRepository.save(student);
  }

  update(id: number, student: Student) {
    return this.studentsRepository.update(id, student).then(() => this.findOne(id));
  }

  remove(id: number) {
    return this.studentsRepository.delete(id);
  }
}