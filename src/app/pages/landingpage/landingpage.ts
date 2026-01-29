import { Component } from '@angular/core';
import { Apiservices } from '../../services/apiservices';

@Component({
  selector: 'app-landingpage',
  imports: [],
  templateUrl: './landingpage.html',
  styleUrl: './landingpage.css',
})
export class Landingpage {

  userName:any=[]
  image:string=''
  istrue=false
  
constructor(private api:Apiservices){}

getusers(){
  this.api.getusers().subscribe({
    next:(res:any)=>{
      console.log(res);
      this.userName=res.results[0].name
      this.image=res.results[0].picture.large
      this.istrue=true

  console.log(this.userName);


      
    },
    error:(err:any)=>{
      console.log(err);
      
    }
  })
}

btnclick(){
  this.getusers()
}
}
