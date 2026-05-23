require('dotenv').config();
const express   = require('express');
const cors      = require('cors');
const helmet    = require('helmet');
const morgan    = require('morgan');
const rateLimit = require('express-rate-limit');

const { connectDB } = require('./config/db');

const authRoutes     = require('./routes/auth');
const productRoutes  = require('./routes/products');
const orderRoutes    = require('./routes/orders');
const userRoutes     = require('./routes/users');
const paymentRoutes  = require('./routes/payments');
const categoryRoutes = require('./routes/categories');

connectDB();

const app = express();
app.set('trust proxy', 1);

// Seguridad
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));

// CORS — permite frontend en Vercel y localhost
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:3000',
    /\.vercel\.app$/,
    'http://localhost:5500',
    'http://127.0.0.1:5500',
  ],
  credentials: true,
  methods: ['GET','POST','PUT','DELETE','PATCH','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
}));

// Stripe Webhook — debe ir ANTES del json parser
app.use(
  '/api/payments/webhook',
  express.raw({ type: 'application/json' }),
  require('./controllers/paymentController').handleWebhook
);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Rate Limiting
const generalLimit = rateLimit({
  windowMs: 15 * 60 * 1000, max: 200,
  message: { error: 'Demasiadas peticiones, intenta en 15 minutos' },
  validate: { xForwardedForHeader: false },
});
const authLimit = rateLimit({
  windowMs: 15 * 60 * 1000, max: 10,
  message: { error: 'Demasiados intentos de autenticación' },
  validate: { xForwardedForHeader: false },
});

app.use('/api/', generalLimit);
app.use('/api/auth/login',           authLimit);
app.use('/api/auth/register',        authLimit);
app.use('/api/auth/forgot-password', authLimit);

// Rutas
app.use('/api/auth',       authRoutes);
app.use('/api/products',   productRoutes);
app.use('/api/orders',     orderRoutes);
app.use('/api/users',      userRoutes);
app.use('/api/payments',   paymentRoutes);
app.use('/api/categories', categoryRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: '✅ CHRONOS Store API funcionando',
    timestamp: new Date().toISOString(),
  });
});

app.use('*', (req, res) => {
  res.status(404).json({ error: `Ruta ${req.originalUrl} no encontrada` });
});

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.statusCode || 500).json({ error: err.message || 'Error interno' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('\n╔══════════════════════════════════════════╗');
  console.log('║   🕐  CHRONOS Store API                 ║');
  console.log(`║   📡  Puerto: ${PORT}                       ║`);
  console.log(`║   🌍  Entorno: ${process.env.NODE_ENV || 'development'}              ║`);
  console.log('╚══════════════════════════════════════════╝\n');
});

module.exports = app;
