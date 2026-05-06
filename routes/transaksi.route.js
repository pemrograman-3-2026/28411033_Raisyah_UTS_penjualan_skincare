import { Router } from 'express';
import { createTransaksi } from '../controllers/transaksi.controller.js';

const router = Router();

router.post('/', createTransaksi);

export default router;