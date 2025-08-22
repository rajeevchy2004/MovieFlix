import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, RouterModule, Header, Footer],
  templateUrl: './signup.html',
  styleUrls: ['./signup.scss']
})
export class Signup {
  onSubmit() {
    // Handle signup logic here
    console.log('Signup form submitted');
  }
}