import express from 'express';
import { runImport } from '../controllers/importController.js';

const router = express.Router();

// POST /api/import/run  -> { path?: string }
router.post('/run', runImport);

export default router;
