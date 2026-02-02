import { Router } from 'express';
import { 
  getAllPets, 
  getPetById, 
  createPet, 
  updatePet, 
  deletePet 
} from '../controllers/pets.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Todas as rotas de pets requerem autenticação
router.use(authMiddleware);

router.get('/', getAllPets);
router.get('/:id', getPetById);
router.post('/', createPet);
router.put('/:id', updatePet);
router.delete('/:id', deletePet);

export default router;
