const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory data store
let people = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', phone: '123-456-7890', age: 30 },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', phone: '234-567-8901', age: 25 },
  { id: 3, name: 'Bob Johnson', email: 'bob.johnson@example.com', phone: '345-678-9012', age: 35 }
];

let nextId = 4;

// Routes

// GET /api/people - Get all people
app.get('/api/people', (req, res) => {
  res.json(people);
});

// GET /api/people/:id - Get person by ID
app.get('/api/people/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const person = people.find(p => p.id === id);
  
  if (person) {
    res.json(person);
  } else {
    res.status(404).json({ error: 'Person not found' });
  }
});

// POST /api/people - Create new person
app.post('/api/people', (req, res) => {
  const { name, email, phone, age } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  
  const newPerson = {
    id: nextId++,
    name: name.trim(),
    email: email.trim(),
    phone: phone ? phone.trim() : null,
    age: age ? parseInt(age) : null
  };
  
  people.push(newPerson);
  res.status(201).json(newPerson);
});

// PUT /api/people/:id - Update person
app.put('/api/people/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const personIndex = people.findIndex(p => p.id === id);
  
  if (personIndex === -1) {
    return res.status(404).json({ error: 'Person not found' });
  }
  
  const { name, email, phone, age } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  
  people[personIndex] = {
    id: id,
    name: name.trim(),
    email: email.trim(),
    phone: phone ? phone.trim() : null,
    age: age ? parseInt(age) : null
  };
  
  res.json(people[personIndex]);
});

// DELETE /api/people/:id - Delete person
app.delete('/api/people/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const personIndex = people.findIndex(p => p.id === id);
  
  if (personIndex === -1) {
    return res.status(404).json({ error: 'Person not found' });
  }
  
  people.splice(personIndex, 1);
  res.status(200).json({ message: 'Person deleted successfully' });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✓ People Management API Server is running!`);
  console.log(`✓ Server listening on http://localhost:${PORT}`);
  console.log(`✓ API endpoints available at http://localhost:${PORT}/api/people\n`);
});

