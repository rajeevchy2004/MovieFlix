import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';

// Import your JSON data directly
import tvShowsData from '../../../assets/data/tv-shows.json';

interface Show {
  id: number;
  title: string;
  country: string;
  image: string;
  description: string;
  episodes: number;
  seasons: number;
  rating: number;
  link: string;
  playlist: string;
  [key: string]: any;
}

interface Category {
  name: string;
  shows: Show[];
}

interface TvShowsResponse {
  categories: Category[];
}

@Component({
  selector: 'app-tv-shows',
  standalone: true,
  imports: [CommonModule, RouterModule, Header, Footer],
  templateUrl: './tv-shows.html',
  styleUrls: ['./tv-shows.scss']
})
export class TvShows implements OnInit {
  categories: Category[] = [];
  isLoading = true;
  errorMessage: string = '';

  ngOnInit() {
    this.loadTvShows();
  }

  loadTvShows() {
    try {
      const response: TvShowsResponse = tvShowsData;
      this.categories = response.categories;
      this.isLoading = false;
    } catch (error) {
      console.error('Error loading TV shows:', error);
      this.isLoading = false;
      this.errorMessage = 'Failed to load TV shows data';
    }
  }

  getCountryFlag(country: string): string {
    const flags: {[key: string]: string} = {
      'American': '🇺🇸',
      'Indian': '🇮🇳',
      'Korean': '🇰🇷',
      'Japanese': '🇯🇵',
      'Spanish': '🇪🇸',
      'USA': '🇺🇸',
      'India': '🇮🇳',
      'South Korea': '🇰🇷',
      'Japan': '🇯🇵',
      'Spain': '🇪🇸'
    };
    return flags[country] || '🌍';
  }

  openShowLink(link: string) {
    if (link && link !== '#') {
      window.open(link, '_blank');
    }
  }

  getTotalShows(): number {
    return this.categories.reduce((total, category) => total + category.shows.length, 0);
  }

  getTotalCategories(): number {
    return this.categories.length;
  }

  // ✅ YEH METHOD YAHAN ADD KARO ✅
  handleImageError(event: any, show: Show) {
    event.target.src = `https://via.placeholder.com/300x450/cccccc/666666?text=${encodeURIComponent(show.title)}`;
  }
}