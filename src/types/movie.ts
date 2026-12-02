export interface RealMovie {
  id: string;
  title: string;
  exists: true;
  poster: string;
  synopsis: string;
  badge?: string;
}

export interface FakeMovie {
  id: string;
  title: string;
  exists: false;
  funnyNote: string;
  poster?: string;
  badge?: string;
}

export type MovieItem = RealMovie | FakeMovie;
