import  { Controller } from '../libs/controller'


export class globalController extends Controller {
    
public browseGlobal() {
    this.response.render("./pages/global")
    }


     public readGlobal () {
     const id = this.request.params.id;
     this.response.render ("/pages/global")
     }

    public editGlobal () {
    const id =this.request.params.id;
    this.response.render ("/pages/global")
    }
    
    public addGlobal () { 
    this.response.render ("/pages/global")
    }


    public deleteGlobal () {
    const id = this.request.params.id;
    this.response.render ("/pages/global")
    }


}
