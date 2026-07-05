import express from 'express';
const router = express.Router();

import { employeePage } from '../controllers/employeeController.mjs';

router.get('/employees', employeePage);


export default router;