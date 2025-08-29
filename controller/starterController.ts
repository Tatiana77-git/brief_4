import  { Controller } from '../libs/controller'



const data = [
  {
    title: "Développeur Front-End",
    description: "Développement d'une application web responsive avec React et Tailwind.",
    skills: ["JavaScript", "React", "CSS"],
    type: "Freelance",
    start_date: "2025-09-15",
    salary: 3500,
    salary_unit: "mois",
    password: "front2025"
  },
  {
    title: "Chef de Projet Digital",
    description: "Coordination d'une équipe agile pour la refonte d'un site e-commerce.",
    skills: ["Gestion de projet", "Scrum", "Communication"],
    type: "CDD",
    start_date: "2025-10-01",
    salary: 4200,
    salary_unit: "mois",
    password: "projet2025"
  },
  {
    title: "Data Analyst",
    description: "Analyse des données clients et mise en place de dashboards avec Power BI.",
    skills: ["SQL", "Python", "Power BI"],
    type: "CDI",
    start_date: "2025-11-01",
    salary: 50000,
    salary_unit: "année",
    password: "data2025"
  }
];
    

export class starterController extends Controller {
    public browseStarter() {
    this.response.render("./pages/starter", {data}) 
        
    }
    
    public showHome() {
    this.response.render("./pages/home", { data });
}


     public readStarter () {
     const id = this.request.params.id;
     this.response.render ("./pages/starter")
     }

    public editStarter () {
    const id =this.request.params.id;
    this.response.render ("./pages/starter")
    }
    
    public addStarter () { 
    this.response.render ("./pages/starter")
    }


    public deleteStarter () {
    const id = this.request.params.id;
    this.response.render ("./pages/starter")
    }


}
 
    

