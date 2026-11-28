import express from 'express';
import authRoutes from './auth.routes.js';

const router = express.Router();

router.use('/auth', authRoutes);

/**
 * @openapi
 * /health:
 *   get:
 *     tags:
 *       - Health
 *     summary: Check API availability
 *     responses:
 *       200:
 *         description: API is available
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: API is running 🚀
 */
router.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API is running 🚀' });
});

export default router;
