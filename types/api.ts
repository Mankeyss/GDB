export interface AutocompleteInterface {
  id: string;
  title: string;
  release_year: number;
}

export interface GamePageInterface {
  title: string;
  release_year: number;
  genres: string[];
  description: string;
  background_image: string;
  ranking: number;
}
