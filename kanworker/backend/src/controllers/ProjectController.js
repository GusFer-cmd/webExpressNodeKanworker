import { AppDataSource } from '../database/data-source.js'
import Project from '../models/Project.js'

export default {
  async create(req, res) {
    const repo = AppDataSource.getRepository(Project)
    const project = repo.create(req.body)
    await repo.save(project)
    return res.status(201).json(project)
  },

  async list(req, res) {
    const repo = AppDataSource.getRepository(Project)
    const projects = await repo.find({ relations: ['owner'] })
    return res.json(projects)
  },

  async update(req, res) {
    const repo = AppDataSource.getRepository(Project)
    await repo.update(req.params.id, req.body)
    return res.sendStatus(204)
  },

  async delete(req, res) {
    const repo = AppDataSource.getRepository(Project)
    await repo.delete(req.params.id)
    return res.sendStatus(204)
  }
}
