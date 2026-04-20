import { Router } from 'express'
import prisma from '../prisma.js'

const router = Router()

// GET all notes
router.get('/', async (req, res) => {
  const { search } = req.query
  const notes = await prisma.note.findMany({
    where: search
      ? { OR: [{ title: { contains: search } }, { content: { contains: search } }] }
      : undefined,
    orderBy: { updatedAt: 'desc' },
  })
  res.json(notes)
})

// GET single note
router.get('/:id', async (req, res) => {
  const note = await prisma.note.findUnique({ where: { id: Number(req.params.id) } })
  if (!note) return res.status(404).json({ error: 'Note not found' })
  res.json(note)
})

// POST create note
router.post('/', async (req, res) => {
  const { title, content, tags } = req.body
  if (!title) return res.status(400).json({ error: 'title is required' })
  const note = await prisma.note.create({ data: { title, content, tags } })
  res.status(201).json(note)
})

// PATCH update note
router.patch('/:id', async (req, res) => {
  const { title, content, tags } = req.body
  const note = await prisma.note.update({
    where: { id: Number(req.params.id) },
    data: { title, content, tags },
  })
  res.json(note)
})

// DELETE note
router.delete('/:id', async (req, res) => {
  await prisma.note.delete({ where: { id: Number(req.params.id) } })
  res.json({ message: 'Deleted' })
})

export default router
