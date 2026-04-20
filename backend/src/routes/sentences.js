import { Router } from 'express'
import prisma from '../prisma.js'

const router = Router()

// POST add sentence to a word
router.post('/', async (req, res) => {
  const { text, translation, source, wordId } = req.body
  if (!text || !wordId) return res.status(400).json({ error: 'text and wordId required' })
  const sentence = await prisma.sentence.create({
    data: { text, translation, source, wordId: Number(wordId) },
  })
  res.status(201).json(sentence)
})

// PATCH update sentence
router.patch('/:id', async (req, res) => {
  const { text, translation, source } = req.body
  const sentence = await prisma.sentence.update({
    where: { id: Number(req.params.id) },
    data: { text, translation, source },
  })
  res.json(sentence)
})

// DELETE sentence
router.delete('/:id', async (req, res) => {
  await prisma.sentence.delete({ where: { id: Number(req.params.id) } })
  res.json({ message: 'Deleted' })
})

export default router
