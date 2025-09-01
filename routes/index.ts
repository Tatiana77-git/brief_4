import { Router } from "express";
import starterRouter from "./starter";
import globalRouter from "./global";


export const router = Router();
router.use(`/`, starterRouter);
router.use (`/global`,globalRouter);




export default router;