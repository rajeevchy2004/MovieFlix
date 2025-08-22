import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';

// Import your JSON data directly
import moviesData from '../../../assets/data/movies.json';

// Define the Movie interface with index signature
interface Movie {
  id: number;
  title: string;
  poster: string;
  rating: number;
  year: number;
  genre: string[];
  country: string;
  videoUrl: string;
  [key: string]: any; // ✅ Yeh line add karo - allows additional properties
}

interface Category {
  name: string;
  movies: Movie[];
}

interface MoviesResponse {
  categories: Category[];
}

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, Header, Footer],
  templateUrl: './movies.html',
  styleUrls: ['./movies.scss']
})
export class Movies implements OnInit {
  allMovies: Movie[] = [];
  categories: string[] = [];
  selectedCategory: string = 'All';
  isLoading: boolean = false;
  errorMessage: string = '';

  ngOnInit() {
    this.loadMovies();
    this.loadCategories();
  }

  loadMovies() {
    try {
      // Extract all movies from all categories
      const response: MoviesResponse = moviesData;
      this.allMovies = [];
      
      response.categories.forEach(category => {
        if (category.movies && Array.isArray(category.movies)) {
          // Fix videoUrl property name if needed
          const fixedMovies = category.movies.map(movie => ({
            ...movie,
            videoUrl: movie['videoln1'] || movie['videoUrl'] || '#' // Handle different property names
          }));
          
          this.allMovies.push(...fixedMovies);
        }
      });
    } catch (error) {
      console.error('Error loading movies:', error);
      this.errorMessage = 'Failed to load movies data';
    }
  }

  loadCategories() {
    try {
      const response: MoviesResponse = moviesData;
      this.categories = ['All', ...response.categories.map(cat => cat.name)];
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    
    if (category === 'All') {
      this.loadMovies();
    } else {
      try {
        const response: MoviesResponse = moviesData;
        const selectedCategory = response.categories.find(cat => cat.name === category);
        
        if (selectedCategory && selectedCategory.movies) {
          // Fix videoUrl property name if needed
          this.allMovies = selectedCategory.movies.map(movie => ({
            ...movie,
            videoUrl: movie['videoln1'] || movie['videoUrl'] || '#'
          }));
        } else {
          this.allMovies = [];
        }
      } catch (error) {
        console.error('Error filtering movies:', error);
        this.allMovies = [];
        this.errorMessage = `Failed to filter movies by category: ${category}`;
      }
    }
  }

  handleImageError(event: any, movie: Movie) {
    event.target.src = `https://via.placeholder.com/300x450/cccccc/666666?text=${encodeURIComponent(movie.title)}`;
  }

  watchMovie(movie: Movie) {
    console.log('Watching movie:', movie.title);
    if (movie.videoUrl && movie.videoUrl !== '#') {
      window.open(movie.videoUrl, '_blank');
    }
  }
}