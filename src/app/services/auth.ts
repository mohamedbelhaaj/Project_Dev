import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  api: any;
  http: any;
  
  resetPassword(email: any) {
    throw new Error('Method not implemented.');
  }
  signUp(email: any, password: any, username: any) {
    throw new Error('Method not implemented.');
  }
  

}
