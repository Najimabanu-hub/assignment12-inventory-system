import express from 'express'
import mongoose from 'mongoose'
import morgan from 'morgan'
import 'dotenv/config'

const app = express()
app.use(express.json())
app.use(morgan('dev'))

// Model
const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true }
})
const Item = mongoose.model('Item', itemSchema)

// Routes
app.get('/', (req, res) => res.send('Inventory API is Running'))
app.get('/health', (req, res) => res.json({ status: 'OK', time: new Date() }))

app.post('/items', async (req, res, next) => {
  try {
    const { name, quantity, price } = req.body
    const item = await Item.create({ name, quantity, price })
    res.status(201).json(item)
  } catch (e) { next(e) }
})

app.get('/items', async (req, res, next) => {
  try {
    const items = await Item.find()
    res.json(items)
  } catch (e) { next(e) }
})

// 404 handler
app.use((req, res) => res.status(404).json({ error: 'Route not found' }))

// Error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Server error' })
})

// Connect DB & start
const PORT = process.env.PORT || 3000
mongoose.connect("mongodb://127.0.0.1:27017/inventorydb")
  .then(() => {
    app.listen(PORT, () => console.log('Server running on port', PORT))
  })
  .catch(err => {
    console.error('DB connection failed', err)
    process.exit(1)
  })
