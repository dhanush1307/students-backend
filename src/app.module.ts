import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentsModule } from './students/students.module';
import { Student } from './students/student.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',      // change if needed
      password: 'root',      // change to your postgres password
      database: 'studentsdb',    // make sure this DB exists
      entities: [Student],
      synchronize: true,
    }),
    StudentsModule,
  ],
})
export class AppModule {}