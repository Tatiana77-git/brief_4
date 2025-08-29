import { Router } from "express";
import   { homeController} from "../controller/homeController";

const home = Router();

home.get("/", (request, response) => {
  const controller = new homeController (request, response);
  controller.home();
});

export default home;
