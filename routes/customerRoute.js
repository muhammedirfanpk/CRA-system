import express from 'express'
import { getAllCustomers,createCustomer } from '../controller/customerController.js';
import { authMiddleware,checkStaff, } from '../middleware/authMiddleware.js';

const router = express.Router();


router.get('/', authMiddleware,checkStaff, getAllCustomers)
router.post('/',authMiddleware,checkStaff, createCustomer)

export default router