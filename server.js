const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json({ limit: '16kb' }));

app.get('/api/achievements', (req, res) => {
  const achievements = [
    { id: 1, title: "1st Place - Regional Science Fair", year: 2025, description: "Built an AI-powered study assistant app." },
    { id: 2, title: "Captain - School Soccer Team", year: "2024-Present", description: "Led team to district finals." },
    { id: 3, title: "Dean's List", year: "2024 & 2025", description: "Maintained 3.9+ GPA." },
    { id: 4, title: "Volunteer of the Year", year: 2025, description: "120+ hours teaching coding." }
  ];

  res.json(achievements);
});

app.get('/api/skills', (req, res) => {
  const skills = ["HTML & CSS", "JavaScript", "Python", "React (Learning)", "Git & GitHub"];
  res.json(skills);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (
    typeof name !== 'string' || !name.trim() ||
    typeof email !== 'string' || !email.trim() ||
    typeof message !== 'string' || !message.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and message are required.'
    });
  }

  console.log('New contact message:', { name, email, message });

  return res.json({
    success: true,
    message: 'Message received! (This is a placeholder)'
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.get('/styles.css', (req, res) => res.sendFile(path.join(__dirname, 'styles.css')));
app.get('/responsive.css', (req, res) => res.sendFile(path.join(__dirname, 'responsive.css')));
app.get('/script.js', (req, res) => res.sendFile(path.join(__dirname, 'script.js')));

app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found.'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Resume website running at http://localhost:${PORT}`);
});