import express from 'express';
import {
  getAllAdoptions,
  getAdoptionById,
  createAdoption,
  updateAdoption,
  deleteAdoption,
  getAdoptionsByAdopter,
  getAdoptionsByPet,
  updateAdoptionStatus,
  getAdoptionStats,
  getAdoptionsByMonth,
  getRecentAdoptions
} from '../controllers/adoption.controller.js';

const router = express.Router();

// 🔹 Specific routes FIRST
router.get('/stats', getAdoptionStats);
router.get('/recent', getRecentAdoptions);
router.get('/month/:year', getAdoptionsByMonth);
router.get('/adopter/:adopterId', getAdoptionsByAdopter);
router.get('/pet/:petId', getAdoptionsByPet);

// 🔹 CRUD ROUTES
router.get('/', getAllAdoptions);
router.post('/', createAdoption);
router.put('/:id', updateAdoption);
router.patch('/:id/status', updateAdoptionStatus);
router.delete('/:id', deleteAdoption);

// 🔥 PARAM ROUTE LAST (very important)
router.get('/:id', getAdoptionById);

export default router;
