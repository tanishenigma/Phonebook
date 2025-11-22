// const dotenv = require('dotenv')
const express = require('express')
const Phonebook = require('./models/person')
const config = require('./utils/config')
const logger = require('./utils/logger')
// dotenv.config()
const app = express()
app.use(express.static('dist'))
app.use(express.json())
logger.info(`Server running on port ${config.PORT}`)
// const baseURL = `http://localhost:${PORT}/api/persons`
const date = new Date()

app.get('/api/persons', async (req, res, next) => {
  Phonebook.find({})
    .then((contact) => {
      res.json(contact)
    })
    .catch((error) => next(error))
})

app.get('/api/persons/:id', (req, res, next) => {
  Phonebook.findById(req.params.id)
    .then((contact) => {
      if (contact) res.json(contact)
      else res.status(404).json({ error: 'Contact not found' })
    })
    .catch((error) => next(error))
})

app.get('/info', async (_, res, next) => {
  Person.find({})
    .then((contacts) =>
      res.send(
        `<h3>Phonebook has info for ${persons.length} people</h3><h3>${date}</h3>`
      )
    )
    .catch((error) => next(error))
})

app.delete('/api/persons/:id', (req, res, next) => {
  Phonebook.findByIdAndDelete(req.params.id)
    .then(() => res.status(204).end())
    .catch((error) => next(error))
})

app.put('/api/persons/:id', (req, res) => {
  const { name, phone, important } = req.body

  Phonebook.findByIdAndUpdate(
    req.params.id,
    { name, phone, important },
    { new: true, runValidators: true }
  )
    .then((updated) => res.json(updated))
    .catch((error) => next(error))
})

app.post('/api/persons', async (req, res, next) => {
  try {
    const { name, phone, important } = req.body
    if (!name || !phone) {
      return res.status(400).json({ error: 'name and phone are required' })
    }
    const entry = await Phonebook.create({
      name: name,
      phone: phone,
      important: important || false,
    })
    res.status(201).json(entry)
  } catch (error) {
    next(error)
  }
})

const unknownEndpoint = (req, res) => {
  res.status(404).json({ error: 'unknown endpoint' })
}
app.use(unknownEndpoint)

const errorHandler = (error, req, res, next) => {
  console.error(error.message)
  if (error.name === 'CastError') {
    return res.status(400).json({ error: 'malfromatted id' })
  } else if (error.name === 'ValidationError') {
    return res.status(400).json({ error: error.message })
  }

  res.status(500).json({ error: 'Something went wrong with the server!' })
}

app.use(errorHandler)
app.listen(config.PORT, () => {
  console.log(`Server running at ${config.PORT}`)
})
