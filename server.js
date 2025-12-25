const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

let members = [
  { id: 1, lastName: 'Иванов', firstName: 'Иван', middleName: 'Иванович', birthDate: '1980-01-01', relation: 'Отец', isApplicant: true },
  { id: 2, lastName: 'Иванова', firstName: 'Мария', middleName: 'Петровна', birthDate: '1982-02-02', relation: 'Мать', isApplicant: false }
]

app.get('/api/family/members', (req, res) => {
  console.log('GET /api/family/members')
  res.json(members)
})

app.post('/api/family/members', (req, res) => {
  console.log('POST /api/family/members')
  const newMember = {
    id: members.length + 1,
    ...req.body
  }
  members.push(newMember)
  res.status(201).json(newMember)
})

app.put('/api/family/members/:id', (req, res) => {
  console.log('PUT /api/family/members/:id')
  const id = parseInt(req.params.id)
  const index = members.findIndex(m => m.id === id)
  
  if (index !== -1) {
    members[index] = { ...members[index], ...req.body }
    res.json(members[index])
  } else {
    res.status(404).json({ error: 'Не найдено' })
  }
})

app.delete('/api/family/members/:id', (req, res) => {
  console.log('DELETE /api/family/members/:id')
  const id = parseInt(req.params.id)
  members = members.filter(m => m.id !== id)
  res.status(204).send()
})

app.listen(3001, () => {
  console.log('API сервер запущен на http://localhost:3001')
})
