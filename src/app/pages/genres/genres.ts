import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';

interface Show {
  title: string;
  image: string;
  url: string;
  type: 'Movie' | 'WebSeries';
}

@Component({
  selector: 'app-genres',
  standalone: true,
  imports: [CommonModule, RouterModule], // ✅ only one imports
  templateUrl: './genres.html',
  styleUrls: ['./genres.scss']
})
export class GenresComponent {
  genre: string = '';
  shows: Show[] = [];

  private allData: { [key: string]: Show[] } = {
    Action: [
      { title: 'Mad Max: Fury Road', image: 'assets/movies/madmax.jpg', url: '/movies/madmax', type: 'Movie' },
      { title: 'John Wick', image: 'assets/movies/johnwick.jpg', url: '/movies/johnwick', type: 'Movie' },
      { title: 'Gladiator', image: 'assets/movies/gladiator.jpg', url: '/movies/gladiator', type: 'Movie' },
      { title: 'Extraction', image: 'assets/movies/extraction.jpg', url: '/movies/extraction', type: 'Movie' },
      { title: 'Avengers: Endgame', image: 'assets/movies/endgame.jpg', url: '/movies/endgame', type: 'Movie' },

      { title: 'The Punisher', image: 'assets/webseries/punisher.jpg', url: '/series/punisher', type: 'WebSeries' },
      { title: 'Daredevil', image: 'assets/webseries/daredevil.jpg', url: '/series/daredevil', type: 'WebSeries' },
      { title: 'Arrow', image: 'assets/webseries/arrow.jpg', url: '/series/arrow', type: 'WebSeries' },
      { title: 'The Boys', image: 'assets/webseries/theboys.jpg', url: '/series/theboys', type: 'WebSeries' },
      { title: 'Jack Ryan', image: 'assets/webseries/jackryan.jpg', url: '/series/jackryan', type: 'WebSeries' }
    ],
    Comedy: [
      { title: 'The Mask', image: 'assets/movies/mask.jpg', url: '/movies/mask', type: 'Movie' },
      { title: 'Superbad', image: 'assets/movies/superbad.jpg', url: '/movies/superbad', type: 'Movie' },
      { title: 'The Hangover', image: 'assets/movies/hangover.jpg', url: '/movies/hangover', type: 'Movie' },
      { title: 'Step Brothers', image: 'assets/movies/stepbrothers.jpg', url: '/movies/stepbrothers', type: 'Movie' },
      { title: 'Jumanji', image: 'assets/movies/jumanji.jpg', url: '/movies/jumanji', type: 'Movie' },

      { title: 'Brooklyn Nine-Nine', image: 'assets/webseries/b99.jpg', url: '/series/b99', type: 'WebSeries' },
      { title: 'The Office', image: 'assets/webseries/office.jpg', url: '/series/office', type: 'WebSeries' },
      { title: 'Friends', image: 'assets/webseries/friends.jpg', url: '/series/friends', type: 'WebSeries' },
      { title: 'How I Met Your Mother', image: 'assets/webseries/himym.jpg', url: '/series/himym', type: 'WebSeries' },
      { title: 'Big Bang Theory', image: 'assets/webseries/bbt.jpg', url: '/series/bbt', type: 'WebSeries' }
    ],
    Drama: [
      { title: 'The Shawshank Redemption', image: 'assets/movies/shawshank.jpg', url: '/movies/shawshank', type: 'Movie' },
      { title: 'Forrest Gump', image: 'assets/movies/forrest.jpg', url: '/movies/forrest', type: 'Movie' },
      { title: 'The Godfather', image: 'assets/movies/godfather.jpg', url: '/movies/godfather', type: 'Movie' },
      { title: 'Titanic', image: 'assets/movies/titanic.jpg', url: '/movies/titanic', type: 'Movie' },
      { title: 'Joker', image: 'assets/movies/joker.jpg', url: '/movies/joker', type: 'Movie' },

      { title: 'Breaking Bad', image: 'assets/webseries/breakingbad.jpg', url: '/series/breakingbad', type: 'WebSeries' },
      { title: 'Better Call Saul', image: 'assets/webseries/bcs.jpg', url: '/series/bcs', type: 'WebSeries' },
      { title: 'Peaky Blinders', image: 'assets/webseries/peaky.jpg', url: '/series/peaky', type: 'WebSeries' },
      { title: 'The Crown', image: 'assets/webseries/crown.jpg', url: '/series/crown', type: 'WebSeries' },
      { title: 'This Is Us', image: 'assets/webseries/thisisus.jpg', url: '/series/thisisus', type: 'WebSeries' }
    ],
    Thriller: [
      { title: 'Se7en', image: 'assets/movies/se7en.jpg', url: '/movies/se7en', type: 'Movie' },
      { title: 'Gone Girl', image: 'assets/movies/gonegirl.jpg', url: '/movies/gonegirl', type: 'Movie' },
      { title: 'Shutter Island', image: 'assets/movies/shutterisland.jpg', url: '/movies/shutterisland', type: 'Movie' },
      { title: 'Prisoners', image: 'assets/movies/prisoners.jpg', url: '/movies/prisoners', type: 'Movie' },
      { title: 'Nightcrawler', image: 'assets/movies/nightcrawler.jpg', url: '/movies/nightcrawler', type: 'Movie' },

      { title: 'Mindhunter', image: 'assets/webseries/mindhunter.jpg', url: '/series/mindhunter', type: 'WebSeries' },
      { title: 'You', image: 'assets/webseries/you.jpg', url: '/series/you', type: 'WebSeries' },
      { title: 'True Detective', image: 'assets/webseries/truedetective.jpg', url: '/series/truedetective', type: 'WebSeries' },
      { title: 'Dexter', image: 'assets/webseries/dexter.jpg', url: '/series/dexter', type: 'WebSeries' },
      { title: 'The Outsider', image: 'assets/webseries/outsider.jpg', url: '/series/outsider', type: 'WebSeries' }
    ],
    Horror: [
      { title: 'The Conjuring', image: 'assets/movies/conjuring.jpg', url: '/movies/conjuring', type: 'Movie' },
      { title: 'It', image: 'assets/movies/it.jpg', url: '/movies/it', type: 'Movie' },
      { title: 'Hereditary', image: 'assets/movies/hereditary.jpg', url: '/movies/hereditary', type: 'Movie' },
      { title: 'Insidious', image: 'assets/movies/insidious.jpg', url: '/movies/insidious', type: 'Movie' },
      { title: 'A Quiet Place', image: 'assets/movies/quietplace.jpg', url: '/movies/quietplace', type: 'Movie' },

      { title: 'The Haunting of Hill House', image: 'assets/webseries/haunting.jpg', url: '/series/haunting', type: 'WebSeries' },
      { title: 'Stranger Things', image: 'assets/webseries/strangerthings.jpg', url: '/series/strangerthings', type: 'WebSeries' },
      { title: 'American Horror Story', image: 'assets/webseries/ahs.jpg', url: '/series/ahs', type: 'WebSeries' },
      { title: 'The Walking Dead', image: 'assets/webseries/twd.jpg', url: '/series/twd', type: 'WebSeries' },
      { title: 'Penny Dreadful', image: 'assets/webseries/penny.jpg', url: '/series/penny', type: 'WebSeries' }
    ],
    'Sci-Fi': [
      { title: 'Interstellar', image: 'assets/movies/interstellar.jpg', url: '/movies/interstellar', type: 'Movie' },
      { title: 'Inception', image: 'assets/movies/inception.jpg', url: '/movies/inception', type: 'Movie' },
      { title: 'The Matrix', image: 'assets/movies/matrix.jpg', url: '/movies/matrix', type: 'Movie' },
      { title: 'Blade Runner 2049', image: 'assets/movies/bladerunner.jpg', url: '/movies/bladerunner', type: 'Movie' },
      { title: 'Dune', image: 'assets/movies/dune.jpg', url: '/movies/dune', type: 'Movie' },

      { title: 'Dark', image: 'assets/webseries/dark.jpg', url: '/series/dark', type: 'WebSeries' },
      { title: 'Westworld', image: 'assets/webseries/westworld.jpg', url: '/series/westworld', type: 'WebSeries' },
      { title: 'The Expanse', image: 'assets/webseries/expanse.jpg', url: '/series/expanse', type: 'WebSeries' },
      { title: 'Altered Carbon', image: 'assets/webseries/alteredcarbon.jpg', url: '/series/alteredcarbon', type: 'WebSeries' },
      { title: 'Black Mirror', image: 'assets/webseries/blackmirror.jpg', url: '/series/blackmirror', type: 'WebSeries' }
    ],
    Romance: [
      { title: 'The Notebook', image: 'assets/movies/notebook.jpg', url: '/movies/notebook', type: 'Movie' },
      { title: 'La La Land', image: 'assets/movies/lalaland.jpg', url: '/movies/lalaland', type: 'Movie' },
      { title: 'Pride & Prejudice', image: 'assets/movies/pride.jpg', url: '/movies/pride', type: 'Movie' },
      { title: 'A Walk to Remember', image: 'assets/movies/walkremember.jpg', url: '/movies/walkremember', type: 'Movie' },
      { title: '500 Days of Summer', image: 'assets/movies/500days.jpg', url: '/movies/500days', type: 'Movie' },

      { title: 'Outlander', image: 'assets/webseries/outlander.jpg', url: '/series/outlander', type: 'WebSeries' },
      { title: 'Bridgerton', image: 'assets/webseries/bridgerton.jpg', url: '/series/bridgerton', type: 'WebSeries' },
      { title: 'Love Alarm', image: 'assets/webseries/lovealarm.jpg', url: '/series/lovealarm', type: 'WebSeries' },
      { title: 'Emily in Paris', image: 'assets/webseries/emily.jpg', url: '/series/emily', type: 'WebSeries' },
      { title: 'Normal People', image: 'assets/webseries/normal.jpg', url: '/series/normal', type: 'WebSeries' }
    ],
    Crime: [
      { title: 'The Departed', image: 'assets/movies/departed.jpg', url: '/movies/departed', type: 'Movie' },
      { title: 'Zodiac', image: 'assets/movies/zodiac.jpg', url: '/movies/zodiac', type: 'Movie' },
      { title: 'The Irishman', image: 'assets/movies/irishman.jpg', url: '/movies/irishman', type: 'Movie' },
      { title: 'Heat', image: 'assets/movies/heat.jpg', url: '/movies/heat', type: 'Movie' },
      { title: 'City of God', image: 'assets/movies/cityofgod.jpg', url: '/movies/cityofgod', type: 'Movie' },

      { title: 'Narcos', image: 'assets/webseries/narcos.jpg', url: '/series/narcos', type: 'WebSeries' },
      { title: 'Peaky Blinders', image: 'assets/webseries/peaky.jpg', url: '/series/peaky', type: 'WebSeries' },
      { title: 'Breaking Bad', image: 'assets/webseries/breakingbad.jpg', url: '/series/breakingbad', type: 'WebSeries' },
      { title: 'Money Heist', image: 'assets/webseries/moneyheist.jpg', url: '/series/moneyheist', type: 'WebSeries' },
      { title: 'Ozark', image: 'assets/webseries/ozark.jpg', url: '/series/ozark', type: 'WebSeries' }
    ],
    Adventure: [
      { title: 'Indiana Jones', image: 'assets/movies/indiana.jpg', url: '/movies/indiana', type: 'Movie' },
      { title: 'Jurassic Park', image: 'assets/movies/jurassic.jpg', url: '/movies/jurassic', type: 'Movie' },
      { title: 'Life of Pi', image: 'assets/movies/lifeofpi.jpg', url: '/movies/lifeofpi', type: 'Movie' },
      { title: 'The Revenant', image: 'assets/movies/revenant.jpg', url: '/movies/revenant', type: 'Movie' },
      { title: 'Cast Away', image: 'assets/movies/castaway.jpg', url: '/movies/castaway', type: 'Movie' },

      { title: 'Lost', image: 'assets/webseries/lost.jpg', url: '/series/lost', type: 'WebSeries' },
      { title: 'Game of Thrones', image: 'assets/webseries/got.jpg', url: '/series/got', type: 'WebSeries' },
      { title: 'The Mandalorian', image: 'assets/webseries/mandalorian.jpg', url: '/series/mandalorian', type: 'WebSeries' },
      { title: 'Vikings', image: 'assets/webseries/vikings.jpg', url: '/series/vikings', type: 'WebSeries' },
      { title: 'One Piece', image: 'assets/webseries/onepiece.jpg', url: '/series/onepiece', type: 'WebSeries' }
    ],
    Fantasy: [
      { title: 'Harry Potter', image: 'assets/movies/harrypotter.jpg', url: '/movies/harrypotter', type: 'Movie' },
      { title: 'The Lord of the Rings', image: 'assets/movies/lotr.jpg', url: '/movies/lotr', type: 'Movie' },
      { title: 'The Hobbit', image: 'assets/movies/hobbit.jpg', url: '/movies/hobbit', type: 'Movie' },
      { title: 'Pan\'s Labyrinth', image: 'assets/movies/pans.jpg', url: '/movies/pans', type: 'Movie' },
      { title: 'Narnia', image: 'assets/movies/narnia.jpg', url: '/movies/narnia', type: 'Movie' },

      { title: 'The Witcher', image: 'assets/webseries/witcher.jpg', url: '/series/witcher', type: 'WebSeries' },
      { title: 'Shadow and Bone', image: 'assets/webseries/shadow.jpg', url: '/series/shadow', type: 'WebSeries' },
      { title: 'His Dark Materials', image: 'assets/webseries/darkmaterials.jpg', url: '/series/darkmaterials', type: 'WebSeries' },
      { title: 'Merlin', image: 'assets/webseries/merlin.jpg', url: '/series/merlin', type: 'WebSeries' },
      { title: 'Game of Thrones', image: 'assets/webseries/got.jpg', url: '/series/got', type: 'WebSeries' }
    ]
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.genre = params['genre'] || 'Action';
      this.shows = this.allData[this.genre] || [];
    });
  }
}
