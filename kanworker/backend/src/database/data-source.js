import { DataSource } from 'typeorm'
import User from '../models/User.js'
import Project from '../models/Project.js'
import Sprint from '../models/Sprint.js'
import Task from '../models/Task.js'
import Comment from '../models/Comment.js'

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: 'database.sqlite',
  synchronize: true,
  entities: [User, Project, Sprint, Task, Comment],
})
