// API Configuration and Offline Fallback Data Constants

export const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY || "22135079";
export const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || "6567d264717260de47a827f3b45cb973";
export const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY || "a35570ea93619cb9c6bfbbc672dbf5ef";

// Check if keys are placeholders or empty
export const isOmdbKeySet = OMDB_API_KEY && OMDB_API_KEY !== "22135079";
export const isTmdbKeySet = TMDB_API_KEY && TMDB_API_KEY !== "YOUR_TMDB_API_KEY";
export const isNewsKeySet = NEWS_API_KEY && NEWS_API_KEY !== "YOUR_NEWS_API_KEY";

// Standard Watch Providers list for fallback display
export const FALLBACK_PROVIDERS = [
  { name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/6/69/Netflix_logo.svg", url: "https://www.netflix.com" },
  { name: "Prime Video", logo: "https://upload.wikimedia.org/wikipedia/commons/1/11/Amazon_Prime_Video_logo.svg", url: "https://www.primevideo.com" },
  { name: "Disney+", logo: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg", url: "https://www.disneyplus.com" },
  { name: "Apple TV", logo: "https://upload.wikimedia.org/wikipedia/commons/2/28/Apple_TV_plus_logo.svg", url: "https://tv.apple.com" },
  { name: "Hulu", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Hulu_Logo.svg", url: "https://www.hulu.com" },
  { name: "Max", logo: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Max_logo.svg", url: "https://www.max.com" }
];

// Curated Movie Dataset for perfect offline fallback
export const MOCK_MOVIES = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Rated: "PG-13",
    Released: "16 Jul 2010",
    Runtime: "148 min",
    Genre: "Action, Sci-Fi, Adventure",
    Director: "Christopher Nolan",
    Writer: "Christopher Nolan",
    Actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page, Tom Hardy",
    Plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project.",
    Language: "English, Japanese, French",
    Country: "United States, United Kingdom",
    Awards: "Won 4 Oscars. 159 wins & 220 nominations total",
    Poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=400&q=80",
    Backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80",
    imdbRating: "8.8",
    imdbVotes: "2,400,000",
    BoxOffice: "$292,576,195",
    Type: "movie",
    trailerUrl: "https://www.youtube.com/embed/YoHD9XEInc0",
    cast: [
      { id: 1, name: "Leonardo DiCaprio", character: "Cobb", profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 2, name: "Joseph Gordon-Levitt", character: "Arthur", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 3, name: "Elliot Page", character: "Ariadne", profile_path: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 4, name: "Tom Hardy", character: "Eames", profile_path: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 5, name: "Ken Watanabe", character: "Saito", profile_path: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 6, name: "Cillian Murphy", character: "Robert Fischer", profile_path: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80" }
    ],
    providers: [
      { name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/6/69/Netflix_logo.svg", url: "https://www.netflix.com" },
      { name: "Prime Video", logo: "https://upload.wikimedia.org/wikipedia/commons/1/11/Amazon_Prime_Video_logo.svg", url: "https://www.primevideo.com" }
    ]
  },
  {
    imdbID: "tt0468569",
    Title: "The Dark Knight",
    Year: "2008",
    Rated: "PG-13",
    Released: "18 Jul 2008",
    Runtime: "152 min",
    Genre: "Action, Crime, Drama",
    Director: "Christopher Nolan",
    Writer: "Jonathan Nolan, Christopher Nolan",
    Actors: "Christian Bale, Heath Ledger, Aaron Eckhart, Maggie Gyllenhaal",
    Plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    Language: "English, Mandarin",
    Country: "United States, United Kingdom",
    Awards: "Won 2 Oscars. 163 wins & 164 nominations total",
    Poster: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=400&q=80",
    Backdrop: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80",
    imdbRating: "9.0",
    imdbVotes: "2,800,000",
    BoxOffice: "$534,858,444",
    Type: "movie",
    trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY",
    cast: [
      { id: 11, name: "Christian Bale", character: "Bruce Wayne / Batman", profile_path: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 12, name: "Heath Ledger", character: "Joker", profile_path: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 13, name: "Aaron Eckhart", character: "Harvey Dent", profile_path: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 14, name: "Michael Caine", character: "Alfred", profile_path: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 15, name: "Gary Oldman", character: "Jim Gordon", profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80" }
    ],
    providers: [
      { name: "Max", logo: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Max_logo.svg", url: "https://www.max.com" },
      { name: "Apple TV", logo: "https://upload.wikimedia.org/wikipedia/commons/2/28/Apple_TV_plus_logo.svg", url: "https://tv.apple.com" }
    ]
  },
  {
    imdbID: "tt0816692",
    Title: "Interstellar",
    Year: "2014",
    Rated: "PG-13",
    Released: "07 Nov 2014",
    Runtime: "169 min",
    Genre: "Adventure, Drama, Sci-Fi",
    Director: "Christopher Nolan",
    Writer: "Jonathan Nolan, Christopher Nolan",
    Actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain, Mackenzie Foy",
    Plot: "When Earth becomes uninhabitable, a team of explorers travels through a wormhole in space in an attempt to ensure humanity's survival.",
    Language: "English",
    Country: "United States, United Kingdom",
    Awards: "Won 1 Oscar. 44 wins & 148 nominations total",
    Poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80",
    Backdrop: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80",
    imdbRating: "8.7",
    imdbVotes: "2,000,000",
    BoxOffice: "$188,020,017",
    Type: "movie",
    trailerUrl: "https://www.youtube.com/embed/zSWdZVtXT7E",
    cast: [
      { id: 21, name: "Matthew McConaughey", character: "Cooper", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 22, name: "Anne Hathaway", character: "Brand", profile_path: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 23, name: "Jessica Chastain", character: "Murph", profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 24, name: "Michael Caine", character: "Professor Brand", profile_path: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80" }
    ],
    providers: [
      { name: "Prime Video", logo: "https://upload.wikimedia.org/wikipedia/commons/1/11/Amazon_Prime_Video_logo.svg", url: "https://www.primevideo.com" },
      { name: "Paramount+", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Paramount%2B_logo.svg", url: "https://www.paramountplus.com" }
    ]
  },
  {
    imdbID: "tt0499549",
    Title: "Avatar",
    Year: "2009",
    Rated: "PG-13",
    Released: "18 Dec 2009",
    Runtime: "162 min",
    Genre: "Action, Adventure, Fantasy, Sci-Fi",
    Director: "James Cameron",
    Writer: "James Cameron",
    Actors: "Sam Worthington, Zoe Saldana, Sigourney Weaver, Stephen Lang",
    Plot: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.",
    Language: "English, Spanish",
    Country: "United States",
    Awards: "Won 3 Oscars. 91 wins & 131 nominations total",
    Poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80",
    Backdrop: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80",
    imdbRating: "7.9",
    imdbVotes: "1,350,000",
    BoxOffice: "$785,221,649",
    Type: "movie",
    trailerUrl: "https://www.youtube.com/embed/5PSNL1q3fc8",
    cast: [
      { id: 31, name: "Sam Worthington", character: "Jake Sully", profile_path: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 32, name: "Zoe Saldana", character: "Neytiri", profile_path: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 33, name: "Sigourney Weaver", character: "Dr. Grace Augustine", profile_path: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80" }
    ],
    providers: [
      { name: "Disney+", logo: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg", url: "https://www.disneyplus.com" }
    ]
  },
  {
    imdbID: "tt0110912",
    Title: "Pulp Fiction",
    Year: "1994",
    Rated: "R",
    Released: "14 Oct 1994",
    Runtime: "154 min",
    Genre: "Crime, Drama",
    Director: "Quentin Tarantino",
    Writer: "Quentin Tarantino, Roger Avary",
    Actors: "John Travolta, Uma Thurman, Samuel L. Jackson, Bruce Willis",
    Plot: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    Language: "English, Spanish, French",
    Country: "United States",
    Awards: "Won 1 Oscar. 73 wins & 75 nominations total",
    Poster: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=400&q=80",
    Backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80",
    imdbRating: "8.9",
    imdbVotes: "2,200,000",
    BoxOffice: "$107,928,762",
    Type: "movie",
    trailerUrl: "https://www.youtube.com/embed/s7EgWkyY_lU",
    cast: [
      { id: 41, name: "John Travolta", character: "Vincent Vega", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 42, name: "Uma Thurman", character: "Mia Wallace", profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 43, name: "Samuel L. Jackson", character: "Jules Winnfield", profile_path: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80" }
    ],
    providers: [
      { name: "Hulu", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Hulu_Logo.svg", url: "https://www.hulu.com" }
    ]
  },
  {
    imdbID: "tt0120338",
    Title: "Titanic",
    Year: "1997",
    Rated: "PG-13",
    Released: "19 Dec 1997",
    Runtime: "194 min",
    Genre: "Drama, Romance",
    Director: "James Cameron",
    Writer: "James Cameron",
    Actors: "Leonardo DiCaprio, Kate Winslet, Billy Zane, Kathy Bates",
    Plot: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.",
    Language: "English, Italian, Swedish, Russian",
    Country: "United States",
    Awards: "Won 11 Oscars. 126 wins & 83 nominations total",
    Poster: "https://images.unsplash.com/photo-1500077423678-25eead48513a?auto=format&fit=crop&w=400&q=80",
    Backdrop: "https://images.unsplash.com/photo-1498036882173-b41c28a8ba34?auto=format&fit=crop&w=1200&q=80",
    imdbRating: "7.9",
    imdbVotes: "1,250,000",
    BoxOffice: "$659,363,944",
    Type: "movie",
    trailerUrl: "https://www.youtube.com/embed/CHekzSiZhsY",
    cast: [
      { id: 51, name: "Leonardo DiCaprio", character: "Jack Dawson", profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 52, name: "Kate Winslet", character: "Rose DeWitt Bukater", profile_path: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 53, name: "Billy Zane", character: "Caledon 'Cal' Hockley", profile_path: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80" }
    ],
    providers: [
      { name: "Disney+", logo: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg", url: "https://www.disneyplus.com" },
      { name: "Prime Video", logo: "https://upload.wikimedia.org/wikipedia/commons/1/11/Amazon_Prime_Video_logo.svg", url: "https://www.primevideo.com" }
    ]
  },
  {
    imdbID: "tt0111161",
    Title: "The Shawshank Redemption",
    Year: "1994",
    Rated: "R",
    Released: "14 Oct 1994",
    Runtime: "142 min",
    Genre: "Drama",
    Director: "Frank Darabont",
    Writer: "Stephen King, Frank Darabont",
    Actors: "Tim Robbins, Morgan Freeman, Bob Gunton, William Sadler",
    Plot: "Over the course of several years, two convicts form a friendship, seeking consolation and, eventually, redemption through basic compassion.",
    Language: "English",
    Country: "United States",
    Awards: "Nominated for 7 Oscars. 21 wins & 43 nominations total",
    Poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=400&q=80",
    Backdrop: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1200&q=80",
    imdbRating: "9.3",
    imdbVotes: "2,900,000",
    BoxOffice: "$28,767,189",
    Type: "movie",
    trailerUrl: "https://www.youtube.com/embed/PLl99DlL6b4",
    cast: [
      { id: 61, name: "Tim Robbins", character: "Andy Dufresne", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80" },
      { id: 62, name: "Morgan Freeman", character: "Ellis Boyd 'Red' Redding", profile_path: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80" }
    ],
    providers: [
      { name: "Apple TV", logo: "https://upload.wikimedia.org/wikipedia/commons/2/28/Apple_TV_plus_logo.svg", url: "https://tv.apple.com" }
    ]
  }
];

// Mock news database
export const MOCK_NEWS = [
  {
    title: "Christopher Nolan Reflects on Inception's Brain-Bending Legacy",
    description: "In an exclusive chat, director Christopher Nolan breaks down the final spinning top scene and the film's lasting impact on intellectual blockbuster cinema.",
    url: "https://example.com/inception-legacy",
    urlToImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=300&q=80"
  },
  {
    title: "The Dark Knight Named Best Superhero Film of All Time in Critic Poll",
    description: "Critical consensus places Nolan's masterpiece at the absolute pinnacle of comic book history, praising Heath Ledger's definitive performance as the Joker.",
    url: "https://example.com/dark-knight-poll",
    urlToImage: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=300&q=80"
  },
  {
    title: "Interstellar's Science: Physicists Praise Kip Thorne's Accurate Wormholes",
    description: "Ten years later, Astrophysicists discuss how the movie helped push real-world computer modelings of black holes like Gargantua to unprecedented accuracy.",
    url: "https://example.com/interstellar-science",
    urlToImage: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=300&q=80"
  },
  {
    title: "James Cameron Shares Exciting Update On Future Avatar Sequels",
    description: "Director James Cameron confirms principal photography has wrapped on the next installment, promising stunning new biome concepts and high-frame-rate marine render technologies.",
    url: "https://example.com/avatar-updates",
    urlToImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=300&q=80"
  },
  {
    title: "Pulp Fiction Re-Release Announced for 30th Anniversary in 4K",
    description: "Quentin Tarantino's era-defining indie masterpiece is returning to select theater venues this fall, fully remastered under direct directorial supervision.",
    url: "https://example.com/pulp-fiction-30",
    urlToImage: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=300&q=80"
  }
];
