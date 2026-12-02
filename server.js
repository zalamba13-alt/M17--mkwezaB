const express = require('express');
const path = require('path');
const { createContactHandler } = require('./lib/contact-handler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '16kb' }));

app.get('/api/achievements', (req, res) => {
  res.json([
    { id: 1, title: '1st Place - Regional Science Fair', year: 2025, description: 'Built an AI-powered study assistant app.' },
    { id: 2, title: 'Captain - School Soccer Team', year: '2024-Present', description: 'Led team to district finals.' },
    { id: 3, title: "Dean's List", year: '2024 & 2025', description: 'Maintained 3.9+ GPA.' },
    { id: 4, title: 'Volunteer of the Year', year: 2025, description: '120+ hours teaching coding.' }
  ]);
});

app.get('/api/skills', (req, res) => {
  res.json(['HTML & CSS', 'JavaScript', 'Python', 'React (Learning)', 'Git & GitHub']);
});

app.post('/api/contact', createContactHandler());

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.get('/styles.css', (req, res) => res.sendFile(path.join(__dirname, 'styles.css')));
app.get('/responsive.css', (req, res) => res.sendFile(path.join(__dirname, 'responsive.css'));
app.get('/modal.css', (req, res) => res.sendFile(path.join(__dirname, 'modal.css')));
app.get('/script.js', (req, res) => res.sendFile(path.join(__dirname, 'script.js')));
app.get('/api', (req, res) => res.status(404).json({ success: false, message: 'API endpoint not found.' }));

app.listen(PORT, () => console.log(`Resume website running at http://localhost:${PORT}`));
