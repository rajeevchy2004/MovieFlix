import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, Header, Footer],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {
  onSubmit() {
    // Handle login logic here
    console.log('Login form submitted');
  }
}