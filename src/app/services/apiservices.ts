import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservices {

  baseusrl:string="https://randomuser.me/api/"


  constructor(private http:HttpClient){}

  getusers(){
    return this.http.get(this.baseusrl)
  }
  
}
