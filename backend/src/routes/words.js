import { Router } from 'express'
import prisma from '../prisma.js'

const router = Router()

// GET all words (with optional search)
router.get('/', async (req, res) => {
  const { search } = req.query
  const words = await prisma.word.findMany({
    where: search
      ? { term: { contains: search } }
      : undefined,
    include: { sentences: true },
    orderBy: { createdAt: 'desc' },
  })
  res.json(words)
})

// GET single word by id
router.get('/:id', async (req, res) => {
  const word = await prisma.word.findUnique({
    where: { id: Number(req.params.id) },
    include: { sentences: true },
  })
  if (!word) return res.status(404).json({ error: 'Word not found' })
  res.json(word)
})

// POST create word
router.post('/', async (req, res) => {
  const { term, translation, language, notes } = req.body
  if (!term) return res.status(400).json({ error: 'term is required' })
  const word = await prisma.word.create({
    data: { term, translation, language, notes },
  })
  res.status(201).json(word)
})

// PATCH update word
router.patch('/:id', async (req, res) => {
  const { term, translation, language, notes } = req.body
  const word = await prisma.word.update({
    where: { id: Number(req.params.id) },
    data: { term, translation, language, notes },
  })
  res.json(word)
})

// DELETE word (cascades sentences)
router.delete('/:id', async (req, res) => {
  await prisma.word.delete({ where: { id: Number(req.params.id) } })
  res.json({ message: 'Deleted' })
})

export default router
