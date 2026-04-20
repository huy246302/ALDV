import express from 'express'
import cors from 'cors'
import wordsRouter from './routes/words.js'
import sentencesRouter from './routes/sentences.js'
import notesRouter from './routes/notes.js'

const app = express()
const PORT = 3001

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.use('/api/words', wordsRouter)
app.use('/api/sentences', sentencesRouter)
app.use('/api/notes', notesRouter)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`)
})
