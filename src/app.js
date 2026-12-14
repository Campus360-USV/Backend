const express = require('express');
const helmet = require('helmet');
const echipamentRoutes = require('./routes/echipamentRoutes');
const laboratorRoutes = require('./routes/laboratorRoutes');
const authRoutes = require('./routes/authRoutes');
const rezervareRoutes = require('./routes/rezervareRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
// KAN-44: header-e de securitate (CSP, X-Frame-Options, X-Content-Type-Options, HSTS etc.)
app.use(helmet());
// Nu mai anunțăm că serverul rulează Express
app.disable('x-powered-by');
app.use(express.json());

// Verificare rapidă că serverul răspunde
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api', authRoutes); // POST /api/login
app.use('/api/laboratoare', laboratorRoutes);
app.use('/api/echipamente', echipamentRoutes);
app.use('/api/rezervari', rezervareRoutes);

// Trebuie să fie ultimele
app.use(notFound);
app.use(errorHandler);

module.exports = app;
