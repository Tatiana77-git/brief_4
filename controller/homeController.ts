import  { Controller } from '../libs/controller'

export class homeController extends Controller {
    
public home() {
    this.response.render("./pages/home")
    }
}
