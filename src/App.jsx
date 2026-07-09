import React, { useState, useMemo } from 'react';
import {
  Menu, Film, Search, Star, X, UserCircle2, Users, SlidersHorizontal, BarChart3,
  Trash2, Fingerprint, TrendingUp, Calendar, LayoutGrid, Filter, Target, Sparkles,
  Info, Brain, Award, Zap, Feather, Rocket, Heart, Home, Eye, Building2, Flame,
  Music, Ghost, Smile, Music2, Compass, Laugh, Shield,
} from 'lucide-react';

// ============================================================================
// DATA: GENRE TAXONOMY
// ============================================================================

const GENRE_COLORS = {
  'Sci-Fi': 'from-cyan-500 to-blue-600',
  Action: 'from-red-500 to-orange-600',
  Thriller: 'from-violet-600 to-purple-700',
  Drama: 'from-amber-500 to-yellow-600',
  Romance: 'from-pink-500 to-rose-600',
  Comedy: 'from-yellow-400 to-amber-500',
  Horror: 'from-red-800 to-neutral-900',
  Mystery: 'from-indigo-600 to-slate-800',
  Adventure: 'from-emerald-500 to-green-600',
  Music: 'from-fuchsia-500 to-pink-600',
  Animation: 'from-sky-400 to-cyan-500',
  Family: 'from-teal-400 to-emerald-500',
  Fantasy: 'from-purple-500 to-indigo-600',
  Crime: 'from-slate-600 to-gray-800',
  War: 'from-stone-600 to-orange-800',
};

const TASTE_LABELS = {
  'Sci-Fi': 'Sci-Fi Explorer',
  Action: 'Action Junkie',
  Thriller: 'Thrill Seeker',
  Drama: 'Drama Devotee',
  Romance: 'Hopeless Romantic',
  Comedy: 'Comedy Connoisseur',
  Horror: 'Horror Hound',
  Mystery: 'Mystery Sleuth',
  Adventure: 'Adventure Junkie',
  Music: 'Rhythm & Soul Fan',
  Animation: 'Animation Enthusiast',
  Family: 'Family Movie Champion',
  Fantasy: 'Fantasy Dreamer',
  Crime: 'Crime Buff',
  War: 'Epic Saga Fan',
};

// ============================================================================
// DATA: MOVIE CATALOG (20 movies)
// ============================================================================

const MOVIES = [
  {
    id: 1,
    title: 'Inception',
    genres: ['Sci-Fi', 'Action', 'Thriller'],
    keywords: ['mind-bending', 'heist', 'dreams'],
    description: 'A skilled thief who infiltrates dreams to steal secrets is offered one last job: plant an idea instead of stealing one.',
    rating: 4.8,
    year: 2010,
    gradient: 'from-slate-800 via-blue-900 to-indigo-950',
    Icon: Brain,
  },
  {
    id: 2,
    title: 'The Shawshank Redemption',
    genres: ['Drama'],
    keywords: ['prison', 'redemption', 'friendship'],
    description: 'A wrongly convicted banker forms an unlikely friendship and quietly plots his path to freedom over two decades in prison.',
    rating: 4.9,
    year: 1994,
    gradient: 'from-amber-800 via-stone-800 to-neutral-900',
    Icon: Award,
  },
  {
    id: 3,
    title: 'The Dark Knight',
    genres: ['Action', 'Crime', 'Thriller'],
    keywords: ['vigilante', 'chaos', 'morality'],
    description: "Gotham's vigilante protector faces his greatest test when a chaos-loving criminal mastermind pushes the city to its breaking point.",
    rating: 4.9,
    year: 2008,
    gradient: 'from-gray-900 via-slate-800 to-black',
    Icon: Zap,
  },
  {
    id: 4,
    title: 'Forrest Gump',
    genres: ['Drama', 'Romance'],
    keywords: ['destiny', 'innocence', 'history'],
    description: 'A kind-hearted, slow-witted man unwittingly influences decades of American history while chasing the love of his life.',
    rating: 4.7,
    year: 1994,
    gradient: 'from-emerald-700 via-teal-800 to-slate-900',
    Icon: Feather,
  },
  {
    id: 5,
    title: 'Interstellar',
    genres: ['Sci-Fi', 'Adventure', 'Drama'],
    keywords: ['space', 'survival', 'time'],
    description: 'A team of explorers travels through a wormhole in search of a new home for humanity as Earth becomes uninhabitable.',
    rating: 4.7,
    year: 2014,
    gradient: 'from-indigo-900 via-blue-950 to-black',
    Icon: Rocket,
  },
  {
    id: 6,
    title: 'The Notebook',
    genres: ['Romance', 'Drama'],
    keywords: ['young-love', 'memory', 'class-divide'],
    description: 'A poor young man and a wealthy young woman fall deeply in love one summer, only to be torn apart by class and circumstance.',
    rating: 4.3,
    year: 2004,
    gradient: 'from-rose-700 via-pink-800 to-orange-900',
    Icon: Heart,
  },
  {
    id: 7,
    title: 'Parasite',
    genres: ['Thriller', 'Drama', 'Comedy'],
    keywords: ['class-divide', 'social-satire', 'twist'],
    description: 'A struggling family schemes their way into the lives of a wealthy household, with darkly comic and tragic consequences.',
    rating: 4.8,
    year: 2019,
    gradient: 'from-zinc-800 via-neutral-900 to-stone-950',
    Icon: Home,
  },
  {
    id: 8,
    title: 'Get Out',
    genres: ['Horror', 'Mystery', 'Thriller'],
    keywords: ['paranoia', 'social-satire', 'twist'],
    description: "A young man's visit to his girlfriend's family estate unravels into a horrifying discovery about their true intentions.",
    rating: 4.5,
    year: 2017,
    gradient: 'from-red-900 via-neutral-900 to-black',
    Icon: Eye,
  },
  {
    id: 9,
    title: 'The Grand Budapest Hotel',
    genres: ['Comedy', 'Adventure', 'Drama'],
    keywords: ['whimsical', 'heist', 'friendship'],
    description: 'A legendary concierge and his loyal lobby boy become entangled in a stolen painting and a battle over a family fortune.',
    rating: 4.6,
    year: 2014,
    gradient: 'from-pink-600 via-fuchsia-700 to-purple-900',
    Icon: Building2,
  },
  {
    id: 10,
    title: 'Mad Max: Fury Road',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    keywords: ['dystopian', 'survival', 'chase'],
    description: 'In a scorched wasteland, a hardened survivor joins a rebel warrior to outrun a warlord and his army across the desert.',
    rating: 4.6,
    year: 2015,
    gradient: 'from-orange-700 via-red-800 to-amber-950',
    Icon: Flame,
  },
  {
    id: 11,
    title: 'La La Land',
    genres: ['Romance', 'Music', 'Drama'],
    keywords: ['young-love', 'dreams', 'ambition'],
    description: 'An aspiring actress and a passionate jazz musician chase their dreams in Los Angeles while falling for each other.',
    rating: 4.5,
    year: 2016,
    gradient: 'from-violet-700 via-fuchsia-800 to-indigo-950',
    Icon: Music,
  },
  {
    id: 12,
    title: 'The Conjuring',
    genres: ['Horror', 'Mystery', 'Thriller'],
    keywords: ['haunting', 'paranormal', 'family'],
    description: 'Paranormal investigators are called to help a family terrorized by a dark presence haunting their isolated farmhouse.',
    rating: 4.4,
    year: 2013,
    gradient: 'from-neutral-900 via-red-950 to-black',
    Icon: Ghost,
  },
  {
    id: 13,
    title: 'Toy Story',
    genres: ['Animation', 'Family', 'Comedy'],
    keywords: ['friendship', 'childhood', 'adventure'],
    description: "A cowboy doll's world is turned upside down when a flashy space ranger toy becomes his owner's new favorite.",
    rating: 4.8,
    year: 1995,
    gradient: 'from-sky-600 via-blue-700 to-indigo-900',
    Icon: Smile,
  },
  {
    id: 14,
    title: 'Whiplash',
    genres: ['Drama', 'Music'],
    keywords: ['ambition', 'mentorship', 'obsession'],
    description: 'An ambitious young drummer pushes himself to the breaking point under the ruthless mentorship of a demanding instructor.',
    rating: 4.7,
    year: 2014,
    gradient: 'from-red-800 via-yellow-900 to-neutral-950',
    Icon: Music2,
  },
  {
    id: 15,
    title: 'John Wick',
    genres: ['Action', 'Thriller', 'Crime'],
    keywords: ['revenge', 'underworld', 'redemption'],
    description: 'A retired hitman comes out of retirement to track down the men who wronged him, unleashing a legendary body count.',
    rating: 4.5,
    year: 2014,
    gradient: 'from-neutral-800 via-red-950 to-black',
    Icon: Target,
  },
  {
    id: 16,
    title: 'Coco',
    genres: ['Animation', 'Family', 'Fantasy', 'Music'],
    keywords: ['family', 'memory', 'afterlife'],
    description: "A young boy with dreams of becoming a musician journeys into the vibrant Land of the Dead to uncover his family's hidden past.",
    rating: 4.8,
    year: 2017,
    gradient: 'from-orange-600 via-pink-700 to-purple-900',
    Icon: Sparkles,
  },
  {
    id: 17,
    title: 'Knives Out',
    genres: ['Mystery', 'Comedy', 'Crime'],
    keywords: ['whodunit', 'family', 'twist'],
    description: 'A brilliant detective investigates the suspicious death of a wealthy crime novelist, and every family member is a suspect.',
    rating: 4.6,
    year: 2019,
    gradient: 'from-red-800 via-rose-900 to-neutral-950',
    Icon: Search,
  },
  {
    id: 18,
    title: 'Spirited Away',
    genres: ['Animation', 'Fantasy', 'Adventure'],
    keywords: ['coming-of-age', 'magic', 'family'],
    description: 'A young girl becomes trapped in a mysterious spirit world and must work in a bathhouse to save her parents and find her way home.',
    rating: 4.9,
    year: 2001,
    gradient: 'from-teal-600 via-emerald-800 to-slate-900',
    Icon: Compass,
  },
  {
    id: 19,
    title: 'The Hangover',
    genres: ['Comedy'],
    keywords: ['friendship', 'chaos', 'misadventure'],
    description: 'Three friends wake up after a wild bachelor party in Las Vegas with no memory of the night, and the groom is missing.',
    rating: 4.2,
    year: 2009,
    gradient: 'from-yellow-600 via-orange-700 to-red-800',
    Icon: Laugh,
  },
  {
    id: 20,
    title: 'Gladiator',
    genres: ['Action', 'Drama', 'War'],
    keywords: ['revenge', 'honor', 'underworld'],
    description: 'A betrayed Roman general is enslaved and rises through the gladiator ranks to seek revenge against the emperor who destroyed his family.',
    rating: 4.6,
    year: 2000,
    gradient: 'from-stone-700 via-amber-900 to-neutral-950',
    Icon: Shield,
  },
];

// ============================================================================
// DATA: MOCK USER PROFILES (for collaborative filtering)
// ============================================================================

const MOCK_PROFILES = [
  {
    id: 'alex',
    name: 'Alex',
    persona: 'Sci-Fi & Action Fanatic',
    Icon: Rocket,
    ratings: {
      1: 5, 2: 3, 3: 5, 4: 2, 5: 5, 6: 1, 7: 3, 8: 3, 9: 3, 10: 5,
      11: 2, 12: 3, 13: 3, 14: 3, 15: 5, 16: 3, 17: 4, 18: 4, 19: 3, 20: 5,
    },
  },
  {
    id: 'jordan',
    name: 'Jordan',
    persona: 'Drama & Romance Aficionado',
    Icon: Heart,
    ratings: {
      1: 3, 2: 5, 3: 2, 4: 5, 5: 4, 6: 5, 7: 4, 8: 2, 9: 4, 10: 2,
      11: 5, 12: 1, 13: 3, 14: 4, 15: 2, 16: 4, 17: 3, 18: 3, 19: 2, 20: 3,
    },
  },
  {
    id: 'sam',
    name: 'Sam',
    persona: 'Comedy & Family Fun Seeker',
    Icon: Smile,
    ratings: {
      1: 3, 2: 3, 3: 3, 4: 4, 5: 3, 6: 3, 7: 3, 8: 2, 9: 5, 10: 3,
      11: 3, 12: 1, 13: 5, 14: 2, 15: 2, 16: 5, 17: 4, 18: 5, 19: 5, 20: 2,
    },
  },
  {
    id: 'taylor',
    name: 'Taylor',
    persona: 'Mystery, Horror & Crime Buff',
    Icon: Ghost,
    ratings: {
      1: 4, 2: 3, 3: 5, 4: 2, 5: 3, 6: 1, 7: 5, 8: 5, 9: 2, 10: 3,
      11: 1, 12: 5, 13: 2, 14: 3, 15: 4, 16: 2, 17: 5, 18: 3, 19: 2, 20: 3,
    },
  },
];

// ============================================================================
// ALGORITHM: CONTENT-BASED FILTERING (Jaccard Similarity)
// ============================================================================

function jaccardSimilarity(listA, listB) {
  const setA = new Set(listA);
  const setB = new Set(listB);
  let intersectionSize = 0;
  setA.forEach((item) => {
    if (setB.has(item)) intersectionSize += 1;
  });
  const unionSize = new Set([...setA, ...setB]).size;
  return unionSize === 0 ? 0 : intersectionSize / unionSize;
}

function movieSimilarity(movieA, movieB) {
  const genreSim = jaccardSimilarity(movieA.genres, movieB.genres);
  const keywordSim = jaccardSimilarity(movieA.keywords, movieB.keywords);
  return {
    combined: genreSim * 0.7 + keywordSim * 0.3,
    genreSim,
    keywordSim,
  };
}

function getContentBasedRecommendations(movies, myRatings, favoriteGenres, limit = 6) {
  const likedEntries = Object.keys(myRatings)
    .filter((id) => myRatings[id] >= 4)
    .map((id) => ({
      movie: movies.find((m) => String(m.id) === String(id)),
      rating: myRatings[id],
    }))
    .filter((entry) => entry.movie);

  const ratedIds = new Set(Object.keys(myRatings));
  const candidates = movies.filter((m) => !ratedIds.has(String(m.id)));

  const results = candidates.map((movie) => {
    let bestMatch = null;
    let totalWeightedSim = 0;
    let totalWeight = 0;

    likedEntries.forEach(({ movie: liked, rating }) => {
      const { combined, genreSim } = movieSimilarity(movie, liked);
      totalWeightedSim += combined * rating;
      totalWeight += rating;

      if (!bestMatch || combined > bestMatch.combined) {
        bestMatch = {
          movie: liked,
          rating,
          combined,
          genreSim,
          sharedGenres: movie.genres.filter((g) => liked.genres.includes(g)),
          sharedKeywords: movie.keywords.filter((k) => liked.keywords.includes(k)),
        };
      }
    });

    const ratingScore = totalWeight > 0 ? totalWeightedSim / totalWeight : 0;

    const genreMatches = favoriteGenres.length > 0
      ? movie.genres.filter((g) => favoriteGenres.includes(g))
      : [];
    const genreScore = favoriteGenres.length > 0
      ? genreMatches.length / movie.genres.length
      : 0;

    let finalScore;
    if (likedEntries.length > 0 && favoriteGenres.length > 0) {
      finalScore = ratingScore * 0.7 + genreScore * 0.3;
    } else if (likedEntries.length > 0) {
      finalScore = ratingScore;
    } else {
      finalScore = genreScore;
    }

    return { movie, score: finalScore, bestMatch, genreMatches };
  });

  return results
    .filter((r) => r.score > 0.001)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function buildContentExplanation(item) {
  const { bestMatch, genreMatches } = item;
  if (bestMatch && (bestMatch.sharedGenres.length > 0 || bestMatch.sharedKeywords.length > 0)) {
    const parts = [];
    if (bestMatch.sharedGenres.length > 0) parts.push(`${bestMatch.sharedGenres.join(', ')} genres`);
    if (bestMatch.sharedKeywords.length > 0) parts.push(`"${bestMatch.sharedKeywords.join(', ')}" themes`);
    return `Shares ${parts.join(' and ')} with ${bestMatch.movie.title}, which you rated ${bestMatch.rating}\u2605.`;
  }
  if (genreMatches.length > 0) {
    return `Matches your favorite genre picks: ${genreMatches.join(', ')}.`;
  }
  return 'Recommended based on your taste profile.';
}

// ============================================================================
// ALGORITHM: COLLABORATIVE FILTERING (Pearson Correlation)
// ============================================================================

function getMean(ratingsObj) {
  const values = Object.values(ratingsObj);
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, v) => acc + v, 0);
  return sum / values.length;
}

function pearsonCorrelation(ratingsA, ratingsB) {
  const idsA = Object.keys(ratingsA);
  const commonIds = idsA.filter((id) => Object.prototype.hasOwnProperty.call(ratingsB, id));
  const n = commonIds.length;
  if (n < 2) return null;

  const valuesA = commonIds.map((id) => ratingsA[id]);
  const valuesB = commonIds.map((id) => ratingsB[id]);

  const meanA = valuesA.reduce((acc, v) => acc + v, 0) / n;
  const meanB = valuesB.reduce((acc, v) => acc + v, 0) / n;

  let numerator = 0;
  let denomA = 0;
  let denomB = 0;

  for (let i = 0; i < n; i += 1) {
    const diffA = valuesA[i] - meanA;
    const diffB = valuesB[i] - meanB;
    numerator += diffA * diffB;
    denomA += diffA * diffA;
    denomB += diffB * diffB;
  }

  if (denomA === 0 || denomB === 0) return 0;
  return numerator / Math.sqrt(denomA * denomB);
}

function getCollaborativeRecommendations(movies, myRatings, similarities, limit = 6) {
  const ratedIds = new Set(Object.keys(myRatings));
  const usable = similarities
    .filter((s) => s.similarity !== null && s.similarity > 0.1)
    .map((s) => ({ ...s, profileMean: getMean(s.profile.ratings) }));

  if (usable.length === 0) return { recs: [] };

  const myMean = getMean(myRatings);
  const candidates = movies.filter((m) => !ratedIds.has(String(m.id)));

  const recs = candidates
    .map((movie) => {
      let numerator = 0;
      let denominator = 0;
      let topContributor = null;
      let topContribution = -Infinity;

      usable.forEach(({ profile, similarity, profileMean }) => {
        const rating = profile.ratings[movie.id];
        if (rating !== undefined) {
          numerator += similarity * (rating - profileMean);
          denominator += Math.abs(similarity);
          const contribution = similarity * rating;
          if (contribution > topContribution) {
            topContribution = contribution;
            topContributor = { profile, similarity, rating };
          }
        }
      });

      if (denominator === 0) return null;
      const predictedRating = Math.max(1, Math.min(5, myMean + numerator / denominator));
      return { movie, predictedRating, topContributor };
    })
    .filter(Boolean)
    .sort((a, b) => b.predictedRating - a.predictedRating)
    .slice(0, limit);

  return { recs };
}

function buildCollaborativeExplanation(item) {
  const { predictedRating, topContributor } = item;
  if (!topContributor) return `Predicted rating: ${predictedRating.toFixed(1)}\u2605 based on similar viewers.`;
  const { profile, similarity, rating } = topContributor;
  return `Predicted ${predictedRating.toFixed(1)}\u2605 \u2014 ${profile.name} (${profile.persona}), ${Math.round(similarity * 100)}% similar to you, rated this ${rating}\u2605.`;
}

function getTopGenre(myRatings, movies) {
  const counts = {};
  Object.keys(myRatings).forEach((id) => {
    if (myRatings[id] >= 4) {
      const movie = movies.find((m) => String(m.id) === id);
      if (movie) {
        movie.genres.forEach((g) => {
          counts[g] = (counts[g] || 0) + 1;
        });
      }
    }
  });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  return sorted.length > 0 ? sorted[0][0] : null;
}

// ============================================================================
// SMALL PRESENTATIONAL COMPONENTS
// ============================================================================

function StarRating({ rating = 0, onRate, size = 20, interactive = true }) {
  const [hoverValue, setHoverValue] = useState(0);
  const displayValue = hoverValue || rating;

  return (
    <div className="flex items-center gap-0.5" onMouseLeave={() => setHoverValue(0)}>
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (!interactive || !onRate) return;
            onRate(rating === value ? 0 : value);
          }}
          onMouseEnter={() => interactive && setHoverValue(value)}
          className={`transition-transform ${interactive ? 'hover:scale-125 cursor-pointer' : 'cursor-default pointer-events-none'}`}
          aria-label={`Rate ${value} star${value > 1 ? 's' : ''}`}
        >
          <Star
            size={size}
            className={value <= displayValue ? 'fill-amber-400 text-amber-400' : 'fill-transparent text-neutral-600'}
          />
        </button>
      ))}
    </div>
  );
}

function GenreChip({ genre, active = true, onClick }) {
  const gradient = GENRE_COLORS[genre] || 'from-neutral-600 to-neutral-700';
  const isInteractive = typeof onClick === 'function';
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-xs font-medium px-2.5 py-1 rounded-full border transition-all whitespace-nowrap ${
        active
          ? `bg-gradient-to-r ${gradient} text-white border-transparent shadow-sm`
          : 'bg-neutral-800/70 text-neutral-400 border-neutral-700'
      } ${isInteractive ? 'hover:opacity-90 cursor-pointer' : 'cursor-default pointer-events-none'}`}
    >
      {genre}
    </button>
  );
}

function EmptyState({ icon: Icon, title, message }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6 border border-dashed border-neutral-800 rounded-2xl bg-neutral-900/30">
      <div className="w-14 h-14 rounded-full bg-neutral-800 flex items-center justify-center mb-4">
        <Icon className="text-neutral-500" size={26} />
      </div>
      <h3 className="text-white font-semibold mb-1.5">{title}</h3>
      <p className="text-sm text-neutral-500 max-w-sm">{message}</p>
    </div>
  );
}

// ============================================================================
// MOVIE COMPONENTS
// ============================================================================

function MovieCard({ movie, myRating, onRate, matchPercent }) {
  return (
    <div className="group relative bg-neutral-900/60 border border-neutral-800 rounded-2xl overflow-hidden hover:border-neutral-600 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40 flex flex-col">
      <div className={`relative h-40 sm:h-44 bg-gradient-to-br ${movie.gradient} flex items-center justify-center overflow-hidden shrink-0`}>
        <movie.Icon className="w-16 h-16 text-white/25 absolute -right-2 -bottom-2 rotate-12" strokeWidth={1.5} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        {matchPercent != null && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm border border-white/10 rounded-full px-2 py-1 text-xs font-semibold text-emerald-300">
            <Target size={12} /> {matchPercent}%
          </div>
        )}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-white font-bold text-lg leading-tight drop-shadow-lg line-clamp-2">{movie.title}</h3>
        </div>
      </div>
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between text-xs text-neutral-400">
          <span className="flex items-center gap-1"><Calendar size={12} /> {movie.year}</span>
          <span className="flex items-center gap-1 text-amber-400"><Star size={12} className="fill-amber-400" /> {movie.rating.toFixed(1)}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {movie.genres.map((g) => <GenreChip key={g} genre={g} />)}
        </div>
        <p className="text-sm text-neutral-400 line-clamp-2 flex-1">{movie.description}</p>
        <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
          <span className="text-xs text-neutral-500">Your rating</span>
          <StarRating rating={myRating || 0} onRate={(v) => onRate(movie.id, v)} size={16} />
        </div>
      </div>
    </div>
  );
}

function RecommendationCard({ item, type }) {
  const { movie } = item;
  const percent = type === 'content'
    ? Math.round(item.score * 100)
    : Math.round((item.predictedRating / 5) * 100);
  const explanation = type === 'content' ? buildContentExplanation(item) : buildCollaborativeExplanation(item);

  return (
    <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl overflow-hidden hover:border-neutral-600 transition-colors">
      <div className={`h-28 bg-gradient-to-br ${movie.gradient} relative flex items-center justify-center shrink-0`}>
        <movie.Icon className="w-12 h-12 text-white/30" strokeWidth={1.5} />
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm rounded-full px-2 py-0.5 text-xs font-bold text-emerald-300">
          {percent}% {type === 'content' ? 'match' : 'predicted'}
        </div>
        <div className="absolute bottom-2 left-2 right-2">
          <h4 className="text-white font-bold text-sm leading-tight drop-shadow-lg line-clamp-1">{movie.title}</h4>
        </div>
      </div>
      <div className="p-3.5">
        <div className="flex flex-wrap gap-1 mb-2">
          {movie.genres.slice(0, 3).map((g) => <GenreChip key={g} genre={g} />)}
        </div>
        <p className="text-xs text-neutral-400 leading-relaxed">{explanation}</p>
      </div>
    </div>
  );
}

// ============================================================================
// LAYOUT: HEADER
// ============================================================================

function Header({ searchQuery, onSearchChange, ratedCount, onOpenSidebar }) {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-neutral-950/80 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center gap-3 sm:gap-6">
        <button type="button" className="lg:hidden text-neutral-300" onClick={onOpenSidebar} aria-label="Open menu">
          <Menu size={22} />
        </button>
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center">
            <Film className="text-neutral-950" size={19} />
          </div>
          <span className="font-black text-white text-lg tracking-tight hidden sm:block">
            CINEMATCH<span className="text-amber-400">.</span>
          </span>
        </div>
        <div className="flex-1 relative max-w-xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={17} />
          <input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search movies or genres..."
            className="w-full bg-neutral-900 border border-neutral-800 focus:border-neutral-600 rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder-neutral-500 outline-none transition-colors"
          />
        </div>
        <div className="hidden sm:flex items-center gap-2 bg-neutral-900 border border-neutral-800 rounded-full px-3.5 py-1.5 shrink-0">
          <Star className="fill-amber-400 text-amber-400" size={14} />
          <span className="text-sm text-white font-semibold">{ratedCount}</span>
          <span className="text-xs text-neutral-500">rated</span>
        </div>
      </div>
    </header>
  );
}

// ============================================================================
// LAYOUT: SIDEBAR
// ============================================================================

function Sidebar({
  isOpen, onClose, ratedCount, tasteLabel, favoriteGenres, onToggleGenre,
  allGenres, onClearHistory, mockProfiles, onLoadPersona, similarities,
}) {
  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed lg:sticky top-0 lg:top-24 left-0 h-full lg:h-auto w-72 max-w-full bg-neutral-950 lg:bg-neutral-900/40 border-r lg:border border-neutral-800 lg:rounded-2xl p-5 z-50 lg:z-0 transition-transform duration-300 lg:self-start shrink-0 flex flex-col gap-6 overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex items-center justify-between lg:hidden">
          <h2 className="font-bold text-white">Your Profile</h2>
          <button type="button" onClick={onClose} aria-label="Close menu">
            <X size={20} className="text-neutral-400" />
          </button>
        </div>

        <div className="bg-gradient-to-br from-neutral-800 to-neutral-900 rounded-xl p-4 border border-neutral-700">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center mb-3">
            <UserCircle2 className="text-neutral-950" size={26} />
          </div>
          <p className="text-white font-semibold">{tasteLabel || 'New Viewer'}</p>
          <p className="text-xs text-neutral-400 mt-1">{ratedCount} movie{ratedCount !== 1 ? 's' : ''} rated</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-neutral-300 mb-3 flex items-center gap-2">
            <Users size={14} /> Try a Persona
          </h3>
          <div className="flex flex-col gap-2">
            {mockProfiles.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onLoadPersona(p.id)}
                className="text-left bg-neutral-800/60 hover:bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 transition-colors flex items-center gap-2.5"
              >
                <p.Icon size={16} className="text-amber-400 shrink-0" />
                <span>
                  <span className="block text-sm text-white font-medium">{p.name}</span>
                  <span className="block text-xs text-neutral-400">{p.persona}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-neutral-300 mb-3 flex items-center gap-2">
            <SlidersHorizontal size={14} /> Favorite Genres
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {allGenres.map((g) => (
              <GenreChip key={g} genre={g} active={favoriteGenres.includes(g)} onClick={() => onToggleGenre(g)} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-neutral-300 mb-3 flex items-center gap-2">
            <BarChart3 size={14} /> Similar Users
          </h3>
          {similarities.every((s) => s.similarity === null) ? (
            <p className="text-xs text-neutral-500">Rate 2+ movies to see your matches.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {similarities.map(({ profile, similarity }) => (
                <div key={profile.id}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-neutral-300">{profile.name}</span>
                    <span className={similarity === null ? 'text-neutral-600' : similarity > 0 ? 'text-emerald-400' : 'text-neutral-500'}>
                      {similarity === null ? '\u2014' : `${Math.round(similarity * 100)}%`}
                    </span>
                  </div>
                  <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
                      style={{ width: `${similarity ? Math.max(0, Math.round(similarity * 100)) : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onClearHistory}
          className="mt-auto flex items-center justify-center gap-2 text-sm text-red-400 hover:text-red-300 border border-red-900/50 hover:border-red-700 rounded-lg py-2.5 transition-colors"
        >
          <Trash2 size={15} /> Clear Rating History
        </button>
      </aside>
    </>
  );
}

// ============================================================================
// LAYOUT: HERO SECTION
// ============================================================================

function HeroSection({ heroData, myRating, onRate }) {
  const { movie, isPersonalized, reason } = heroData;
  return (
    <section className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${movie.gradient} flex items-end p-6 sm:p-10 pt-28 sm:pt-40 mb-10 border border-white/10`}>
      <movie.Icon className="absolute -right-6 -top-6 w-56 h-56 text-white/10 rotate-12" strokeWidth={1} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
      <div className="relative z-10 max-w-2xl">
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 border ${
            isPersonalized
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
              : 'bg-neutral-800/60 text-neutral-300 border-neutral-600/40'
          }`}
        >
          {isPersonalized ? <Fingerprint size={13} /> : <TrendingUp size={13} />}
          {isPersonalized ? 'Picked For You' : 'Trending Now'}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3 drop-shadow-xl tracking-tight">{movie.title}</h1>
        <div className="flex flex-wrap gap-2 mb-4">
          {movie.genres.map((g) => <GenreChip key={g} genre={g} />)}
          <span className="flex items-center gap-1 text-xs bg-neutral-900/70 text-neutral-300 px-2.5 py-1 rounded-full border border-neutral-700">
            <Calendar size={11} />{movie.year}
          </span>
          <span className="flex items-center gap-1 text-xs bg-neutral-900/70 text-amber-300 px-2.5 py-1 rounded-full border border-neutral-700">
            <Star size={11} className="fill-amber-400" />{movie.rating.toFixed(1)}
          </span>
        </div>
        <p className="text-neutral-200 text-sm sm:text-base mb-5 max-w-xl leading-relaxed">{movie.description}</p>
        <p className="text-xs sm:text-sm text-neutral-300 italic mb-6">{reason}</p>
        <div className="flex items-center gap-4">
          <span className="text-xs text-neutral-400 uppercase tracking-wide">Rate it</span>
          <StarRating rating={myRating || 0} onRate={(v) => onRate(movie.id, v)} size={22} />
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// LAYOUT: CATALOG SECTION
// ============================================================================

function CatalogSection({
  movies, allGenres, genreFilter, setGenreFilter, sortBy, setSortBy, myRatings, onRate, recommendationMap,
}) {
  return (
    <section className="mt-2 mb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-2">
          <LayoutGrid className="text-amber-400" size={22} />
          <h2 className="text-2xl font-bold text-white">Browse the Catalog</h2>
        </div>
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-neutral-500" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-neutral-900 border border-neutral-800 text-sm text-neutral-300 rounded-lg px-3 py-1.5 outline-none focus:border-neutral-600"
          >
            <option value="rating">Top Rated</option>
            <option value="year">Newest</option>
            <option value="title">Title A\u2013Z</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <GenreChip genre="All" active={genreFilter === 'All'} onClick={() => setGenreFilter('All')} />
        {allGenres.map((g) => (
          <GenreChip key={g} genre={g} active={genreFilter === g} onClick={() => setGenreFilter(g)} />
        ))}
      </div>

      {movies.length === 0 ? (
        <EmptyState icon={Search} title="No movies found" message="Try a different search term or clear your genre filter." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              myRating={myRatings[movie.id]}
              onRate={onRate}
              matchPercent={recommendationMap[movie.id]}
            />
          ))}
        </div>
      )}
    </section>
  );
}

// ============================================================================
// LAYOUT: RECOMMENDATION PANEL
// ============================================================================

function RecommendationPanel({ activeTab, setActiveTab, contentRecs, collabRecs, ratedCount, totalMovies }) {
  const allRated = ratedCount >= totalMovies;

  return (
    <section className="mb-12">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="text-amber-400" size={22} />
        <h2 className="text-2xl font-bold text-white">Recommended For You</h2>
      </div>
      <p className="text-neutral-400 text-sm mb-6">Two engines, two perspectives \u2014 see how each one thinks.</p>

      <div className="flex gap-2 mb-6 bg-neutral-900/60 border border-neutral-800 rounded-xl p-1 w-full sm:w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('content')}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'content' ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <Fingerprint size={16} /> Content-Based
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('collaborative')}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'collaborative' ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <Users size={16} /> Collaborative
        </button>
      </div>

      {activeTab === 'content' ? (
        <div>
          <div className="bg-neutral-900/40 border border-neutral-800 rounded-xl p-4 mb-5 flex gap-3">
            <Info className="text-cyan-400 shrink-0 mt-0.5" size={18} />
            <p className="text-sm text-neutral-300">
              <strong className="text-white">How this works: </strong>
              We compare the genre and theme DNA of movies you have rated 4\u2605 or 5\u2605 (plus your favorite genre picks) against everything else in the catalog using <strong className="text-white">Jaccard Similarity</strong> \u2014 shared genres divided by total unique genres between the two movies.
            </p>
          </div>
          {contentRecs.length === 0 ? (
            <EmptyState
              icon={Fingerprint}
              title={allRated ? "You've rated the entire catalog!" : 'No content matches yet'}
              message={allRated
                ? 'Incredible dedication! There is nothing left to recommend \u2014 clear your history to explore fresh picks.'
                : 'Rate a movie 4\u2605 or 5\u2605, or pick a few favorite genres in the sidebar, to unlock genre-based picks.'}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {contentRecs.map((item) => (
                <RecommendationCard key={item.movie.id} item={item} type="content" />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div>
          <div className="bg-neutral-900/40 border border-neutral-800 rounded-xl p-4 mb-5 flex gap-3">
            <Info className="text-violet-400 shrink-0 mt-0.5" size={18} />
            <p className="text-sm text-neutral-300">
              <strong className="text-white">How this works: </strong>
              We measure <strong className="text-white">Pearson correlation</strong> between your rating pattern and 4 mock viewer profiles, then predict your rating for movies those similar viewers loved that you have not seen yet.
            </p>
          </div>
          {collabRecs.length === 0 ? (
            <EmptyState
              icon={Users}
              title={allRated ? "You've rated the entire catalog!" : 'Not enough data to find your match'}
              message={allRated
                ? 'There is nothing left to recommend \u2014 clear your history to explore fresh picks.'
                : ratedCount < 2
                  ? 'Rate at least 2 movies so we can compare your taste to other viewers.'
                  : 'None of the mock viewers share your taste yet \u2014 try rating a few more titles.'}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {collabRecs.map((item) => (
                <RecommendationCard key={item.movie.id} item={item} type="collaborative" />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

// ============================================================================
// MAIN APP
// ============================================================================

export default function MovieRecommendationApp() {
  const [myRatings, setMyRatings] = useState({});
  const [favoriteGenres, setFavoriteGenres] = useState([]);
  const [activeTab, setActiveTab] = useState('content');
  const [searchQuery, setSearchQuery] = useState('');
  const [genreFilter, setGenreFilter] = useState('All');
  const [sortBy, setSortBy] = useState('rating');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const allGenres = useMemo(() => {
    const set = new Set();
    MOVIES.forEach((m) => m.genres.forEach((g) => set.add(g)));
    return Array.from(set).sort();
  }, []);

  const ratedCount = Object.keys(myRatings).length;

  function handleRate(movieId, value) {
    setMyRatings((prev) => {
      const next = { ...prev };
      if (!value) {
        delete next[movieId];
      } else {
        next[movieId] = value;
      }
      return next;
    });
  }

  function handleToggleGenre(genre) {
    setFavoriteGenres((prev) => (prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]));
  }

  function handleClearHistory() {
    setMyRatings({});
  }

  function handleLoadPersona(personaId) {
    const persona = MOCK_PROFILES.find((p) => p.id === personaId);
    if (!persona) return;
    const topRatings = {};
    Object.entries(persona.ratings).forEach(([movieId, rating]) => {
      if (rating >= 4) topRatings[movieId] = rating;
    });
    setMyRatings(topRatings);
  }

  const contentRecs = useMemo(
    () => getContentBasedRecommendations(MOVIES, myRatings, favoriteGenres, 6),
    [myRatings, favoriteGenres],
  );

  const allSimilarities = useMemo(
    () => MOCK_PROFILES
      .map((p) => ({ profile: p, similarity: pearsonCorrelation(myRatings, p.ratings) }))
      .sort((a, b) => (b.similarity ?? -2) - (a.similarity ?? -2)),
    [myRatings],
  );

  const collaborativeData = useMemo(
    () => getCollaborativeRecommendations(MOVIES, myRatings, allSimilarities, 6),
    [myRatings, allSimilarities],
  );

  const recommendationMap = useMemo(() => {
    const map = {};
    contentRecs.forEach((r) => {
      map[r.movie.id] = Math.round(r.score * 100);
    });
    collaborativeData.recs.forEach((r) => {
      const pct = Math.round((r.predictedRating / 5) * 100);
      if (!map[r.movie.id] || pct > map[r.movie.id]) map[r.movie.id] = pct;
    });
    return map;
  }, [contentRecs, collaborativeData]);

  const tasteLabel = useMemo(() => {
    const topGenre = getTopGenre(myRatings, MOVIES);
    return topGenre ? (TASTE_LABELS[topGenre] || `${topGenre} Fan`) : null;
  }, [myRatings]);

  const heroData = useMemo(() => {
    if (contentRecs.length > 0) {
      const top = contentRecs[0];
      return {
        movie: top.movie,
        isPersonalized: true,
        reason: buildContentExplanation(top),
      };
    }
    const unratedPool = MOVIES.filter((m) => !(String(m.id) in myRatings));
    const pool = unratedPool.length > 0 ? unratedPool : MOVIES;
    const fallback = [...pool].sort((a, b) => b.rating - a.rating)[0];
    return {
      movie: fallback,
      isPersonalized: false,
      reason: 'Rate a few movies or pick your favorite genres in the sidebar to unlock a pick made just for you.',
    };
  }, [contentRecs, myRatings]);

  const filteredMovies = useMemo(() => {
    let list = MOVIES;
    if (genreFilter !== 'All') list = list.filter((m) => m.genres.includes(genreFilter));
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter((m) => m.title.toLowerCase().includes(q) || m.genres.some((g) => g.toLowerCase().includes(q)));
    }
    const sorted = [...list];
    if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'year') sorted.sort((a, b) => b.year - a.year);
    else if (sortBy === 'title') sorted.sort((a, b) => a.title.localeCompare(b.title));
    return sorted;
  }, [searchQuery, genreFilter, sortBy]);

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        ratedCount={ratedCount}
        onOpenSidebar={() => setSidebarOpen(true)}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 lg:flex lg:gap-6 items-start">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          ratedCount={ratedCount}
          tasteLabel={tasteLabel}
          favoriteGenres={favoriteGenres}
          onToggleGenre={handleToggleGenre}
          allGenres={allGenres}
          onClearHistory={handleClearHistory}
          mockProfiles={MOCK_PROFILES}
          onLoadPersona={handleLoadPersona}
          similarities={allSimilarities}
        />
        <main className="flex-1 min-w-0">
          <HeroSection heroData={heroData} myRating={myRatings[heroData.movie.id]} onRate={handleRate} />
          <CatalogSection
            movies={filteredMovies}
            allGenres={allGenres}
            genreFilter={genreFilter}
            setGenreFilter={setGenreFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
            myRatings={myRatings}
            onRate={handleRate}
            recommendationMap={recommendationMap}
          />
          <RecommendationPanel
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            contentRecs={contentRecs}
            collabRecs={collaborativeData.recs}
            ratedCount={ratedCount}
            totalMovies={MOVIES.length}
          />
        </main>
      </div>
    </div>
  );
}
