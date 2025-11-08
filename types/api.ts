export interface AutocompleteInterface {
  id: string;
  title: string;
  release_year: number;
}

export interface AuthRequest {
  mail: string;
  password: string;
}

export interface GamePageInterface {
  title: string;
  release_year: number;
  genres: genreType[];
  images: imageType[];
  description: string;
  background_image: string;
  ranking: number;
  rating: null | number;
}

export type genreType = {
  genre: string;
};

export type imageType = {
  image_id: string;
  url: string;
};

export interface FeedInterface {
  title: string;
  release_year: number;
  id: string;
}
