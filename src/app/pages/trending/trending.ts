import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';

// Import your JSON data directly
import trendingData from '../../../assets/data/trending.json';

// Define interfaces for type safety
interface TrendingItem {
  title: string;
  poster: string;
  rating: number;
  year: number;
  link: string;
}

interface TrendingData {
  movies?: TrendingItem[];
  webseries?: TrendingItem[];
  drama?: TrendingItem[];
  cartoon?: TrendingItem[];
  story?: TrendingItem[];
  [key: string]: TrendingItem[] | undefined;
}

@Component({
  selector: 'app-trending',
  standalone: true,
  imports: [CommonModule, Header, Footer],
  templateUrl: './trending.html',
  styleUrls: ['./trending.scss']
})
export class Trending implements OnInit {
  data: TrendingData = {};

  ngOnInit() {
    this.loadTrendingData();
  }

  loadTrendingData() {
    try {
      this.data = trendingData;
    } catch (error) {
      console.error('Error loading trending data:', error);
    }
  }

  handleImageError(event: any, item: TrendingItem) {
    event.target.src = `https://via.placeholder.com/300x450/cccccc/666666?text=${encodeURIComponent(item.title)}`;
  }

  // ✅ New method to check if any data exists
  hasData(): boolean {
    return !!(this.data.movies?.length || 
             this.data.webseries?.length || 
             this.data.drama?.length || 
             this.data.cartoon?.length || 
             this.data.story?.length);
  }
}