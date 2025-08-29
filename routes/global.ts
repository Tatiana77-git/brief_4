import { Router } from "express";
import { globalController} from "../controller/globalController";


const globalRouter = Router();

globalRouter.get("/", (request, response) => {
  const controller = new globalController(request, response);
  controller.browseGlobal();
});

globalRouter.get ("/:id" , (request,response) => {
  const controller = new globalController (request, response);
  controller.readGlobal()
}) ;


 globalRouter.put("/:id", (request, response) => {
   const controller = new globalController(request, response);
   controller.editGlobal();
 });

 globalRouter.post("/", (request, response) => {
   const controller = new globalController(request, response);
   controller.addGlobal();
 });

 globalRouter.delete("/:id", (request, response) => {
   const controller = new globalController(request, response);
   controller.deleteGlobal();
 });

export default globalRouter;

