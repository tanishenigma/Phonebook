const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()

if (process.argv.length < 5) {
  console.log('Usage: node mongo.js <password> <name> <number>')
  process.exit(1)
}

const password = process.argv[2]
const name = process.argv[3]
const phone = process.argv[4]

const url = process.env.MONGODB_URI

mongoose.set('strictQuery', false)

mongoose
  .connect(url)
  .then(() => {
    console.log('Connected to MongoDB')

    const personSchema = new mongoose.Schema({
      name: String,
      phone: String,
      important: Boolean,
    })

    const Person = mongoose.model('Person', personSchema)

    const entry = new Person({
      name,
      phone,
      important: false,
    })

    return entry.save()
  })
  .then(() => {
    console.log(`added ${name} number ${phone} to phonebook`)
  })
  .catch((error) => {
    console.error('Error:', error.message)
  })
  .finally(() => {
    mongoose.connection.close()
  })
