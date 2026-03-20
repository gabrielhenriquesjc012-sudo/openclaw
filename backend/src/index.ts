import express from 'express';
import { PrismaClient } from '@prisma/client';
import cors from 'cors';

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());

// Health
app.get('/health', (req, res) => res.json({ ok: true }));

// Get conversions
app.get('/api/conversions', async (req, res) => {
  const { source, limit = 100 } = req.query;
  const where = source ? { source: source as string } : {};
  const data = await prisma.conversion.findMany({
    where,
    take: Number(limit),
    orderBy: { created_at: 'desc' },
  });
  res.json(data);
});

// Create conversion
app.post('/api/conversions', async (req, res) => {
  const { user_id, source, funnel, revenue } = req.body;
  const created = await prisma.conversion.create({
    data: {
      user_id: user_id ?? 'anonymous',
      source: source ?? 'unknown',
      funnel: funnel ?? 'default',
      revenue: revenue ?? 0,
    },
  });
  res.status(201).json(created);
});

const PORT = process.env.PORT ?? 3001;
app.listen(PORT, () => console.log(`🚀 API rodando na porta ${PORT}`));
