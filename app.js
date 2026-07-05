import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

import employeeRoutes from './routes/employeeRoute.mjs';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);          
const __dirname = path.dirname(__filename);

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

//Static files
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', employeeRoutes);

app.get('/', (req, res) => {
  res.render('index', {
    title: 'Asset Management System',   
    message: 'Welcome to Asset Management System'         
  });
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});