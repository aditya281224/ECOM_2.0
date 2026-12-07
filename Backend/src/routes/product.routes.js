import {Router} from "express";
import { createProduct, getSellerProducts } from "../controllers/products.controller.js";
import { authenticateSeller } from "../middleware/auth.middleware.js";
import { createProductValidator } from "../middleware/product.validator.js";
import multer from "multer";
const router = Router();

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, 
 });

router.post("/", authenticateSeller, createProductValidator,upload.array("images", 7), createProduct);
router.get("/seller",authenticateSeller,getSellerProducts);

export default router;
