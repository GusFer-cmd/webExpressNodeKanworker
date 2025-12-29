import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm'
import User from './User.js'

@Entity()
export default class Project {
  @PrimaryGeneratedColumn()
  id

  @Column()
  title

  @Column()
  description

  @Column()
  visibility

  @ManyToOne(() => User)
  owner
}
