import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

@Entity()
export default class User {
  @PrimaryGeneratedColumn()
  id

  @Column()
  name

  @Column({ unique: true })
  email

  @Column()
  password

  @Column()
  access_level
}
