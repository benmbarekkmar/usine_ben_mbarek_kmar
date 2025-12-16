import { Entity, Column, ObjectIdColumn, BeforeInsert } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity()
export class UsineNomPrenom {

  @ObjectIdColumn()
  _id: ObjectId;

  @Column()
  nom: string;

  @Column()
  dateConstruction: Date;

  @Column()
  status: boolean;

  @Column()
  nbreEmployee: number;

  @BeforeInsert()
  addExtraEmployees() {
    this.nbreEmployee += 10;
  }
}
