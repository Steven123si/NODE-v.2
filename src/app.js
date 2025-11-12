const express = require('express');
const userRoutes = require('./route/routeusers');
const taskRoutes = require('./route/task');
const { task } = require('./prisma');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ 
    message: 'Running'
  });
});

app.use('/', userRoutes);
app.use('/', task, taskRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});