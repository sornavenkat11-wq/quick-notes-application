// Quick Notes — Express REST API + static frontend.
const path = require('node:path');
const crypto = require('node:crypto');
const express = require('express');
const { createStore } = require('./store');

const app = express();
const PORT = process.env.PORT || 3000;
const MAX_LENGTH = 500;
const notes = createStore(path.join(__dirname, 'data', 'notes.json'), []);

app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/notes', (req, res) => {
  const list = notes.all().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  res.json(list);
});

app.post('/api/notes', (req, res) => {
  const text = req.body?.text;
  if (typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ error: 'Write something before saving.' });
  }
  if (text.trim().length > MAX_LENGTH) {
    return res.status(400).json({ error: `A note can contain at most ${MAX_LENGTH} characters.` });
  }
  const note = { id: crypto.randomUUID(), text: text.trim(), createdAt: new Date().toISOString() };
  const list = notes.all();
  list.push(note);
  notes.save(list);
  return res.status(201).json(note);
});

app.delete('/api/notes/:id', (req, res) => {
  const list = notes.all();
  const remaining = list.filter((note) => note.id !== req.params.id);
  if (remaining.length === list.length) {
    return res.status(404).json({ error: 'That note could not be found.' });
  }
  notes.save(remaining);
  return res.status(204).end();
});

app.use('/api', (req, res) => res.status(404).json({ error: 'There is no API route at this address.' }));
app.use((err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? 'Something went wrong on the server.' : 'Please send a valid JSON request.' });
});

app.listen(PORT, () => console.log(`Quick Notes is running at http://localhost:${PORT}`));
