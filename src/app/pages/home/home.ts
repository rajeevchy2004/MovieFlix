import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Header, Footer],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home {
  constructor(private router: Router) {}

  navigateToMovies() {
    this.router.navigate(['/movies']);
  }

  navigateToTrending() {
    // Navigate to trending section or page
    // For now, let's navigate to movies with a query parameter
    this.router.navigate(['/trending'], { queryParams: { category: 'trending' } });
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}