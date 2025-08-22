import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class Header {
  isDarkMode = false;
  isGenresOpen = false;
  genres = ['Action', 'Comedy', 'Drama', 'Thriller', 'Horror', 'Sci-Fi', 'Romance', 'Crime', 'Adventure', 'Fantasy'];
  
  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark-theme', this.isDarkMode);
  }

  toggleGenres() {
    this.isGenresOpen = !this.isGenresOpen;
  }

  closeGenres() {
    this.isGenresOpen = false;
  }

  getGenreIcon(genre: string): string {
    const genreIcons: {[key: string]: string} = {
      'Action': '💥',
      'Comedy': '😂',
      'Drama': '🎭',
      'Thriller': '🔪',
      'Horror': '👻',
      'Sci-Fi': '🚀',
      'Romance': '💕',
      'Crime': '🔫',
      'Adventure': '🗺️',
      'Fantasy': '🐉'
    };
    return genreIcons[genre] || '🎬';
  }
}