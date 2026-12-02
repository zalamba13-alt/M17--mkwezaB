const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '16kb' }));

// Keep this endpoint aligned with the verified learning milestones shown in index.html.
app.get('/api/achievements', (req, res) => {
  res.json([
    {
      id: 1,
      title: 'Studying Information Technology',
      year: 'Level 4 · Expected graduation 2028',
      description: 'Currently studying at the National College of Information and Technology in Lilongwe.'
    },
    {
      id: 2,
      title: 'Building practical projects',
      year: 'Ongoing',
      description: 'Developing a personal portfolio, a StudyBuddy learning-tool concept, and a school event website.'
    },
    {
      id: 3,
      title: 'Growing development skills',
      year: 'Ongoing',
      description: 'Practising HTML, CSS, JavaScript, and GitHub while learning Python, React, and Node.js.'
    }
  ]);
});

app.get('/api/skills', (req, res) => {
  res.json(['HTML & CSS', 'JavaScript', 'Python', 'React (Learning)', 'Git & GitHub']);
});

app.post('/api/contact', (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const errors = {};
  if (name.length < 2) errors.name = 'Please enter at least 2 characters.';
  if (name.length > 80) errors.name = 'Name must be 80 characters or fewer.';

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) errors.email = 'Please enter a valid email address.';
  if (email.length > 254) errors.email = 'Email must be 254 characters or fewer.';

  if (message.length < 10) errors.message = 'Please enter at least 10 characters.';
  if (message.length > 5000) errors.message = 'Message must be 5000 characters or fewer.'

  if (Object.keys(errors).length) {
    return res.status(400).json({ success: false, message: 'Please correct the highlighted fields.', errors });
  }

  console.log('New contact message:', { name, email, message });

  return res.status(201).json({
    success: true,
    message: 'Thanks! Your message was received successfully.'
  });
});

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.get('/styles.css', (req, res) => res.sendFile(path.join(__dirname, 'styles.css')));
app.get('/responsive.css', (req, res) => res.sendFile(path.join(__dirname, 'responsive.css')));
app.get('/modal.css', (req, res) => res.sendFile(path.join(__dirname, 'modal.css')));
app.get('/script.js', (req, res) => res.sendFile(path.join(__dirname, 'script.js')));

app.use('/api', (req, res) => res.status(404).json({ success: false, message: 'API endpoint not found.' }));

app.listen(PORT, () => console.log(`🚀 Resume website running at http://localhost:${PORT}`));
