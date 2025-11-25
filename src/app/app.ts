import { CommonModule } from '@angular/common';
import { Component, signal,OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import firebase from 'firebase/compat/app';

import { LoginService } from '../login.service';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
   protected readonly title = signal('UNIVERSIDADES');

  ngOnInit(): void {
    firebase.initializeApp({
  apiKey: "AIzaSyADrDTMxYX_RQBlH1vJN5Bu1_vUfeuhdfI",
  authDomain: "miseempleado2025.firebaseapp.com",
    })
  };

  constructor(private loginService: LoginService){}

  estaLogueado(){
    return this.loginService.estaLogueado();
  }

  logout(){
    this.loginService.logout();
  }
  
}
