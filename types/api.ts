export interface AutocompleteInterface {
  id: string;
  title: string;
  release_year: number;
}

export interface GamePageInterface {
  title: string;
  release_year: number;
  genres: genreType[];
  images: imageType[];
  description: string;
  background_image: string;
  ranking: number;
}

export type genreType = {
  genre: string;
};

export type imageType = {
  image_id: string;
  url: string;
};
