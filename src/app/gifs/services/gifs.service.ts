import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import type { GiphyResponse } from '../interfaces/giphy.interfaces';
import type { Gif } from '../interfaces/gif.interface';
import { GifMapper } from '../mapper/gif.mapper';
import { map, tap, type Observable,  } from 'rxjs';

  const GIF_KEY = 'gifs';

  const loadFromLocalStrorage = () =>{
    const gifFromLocalStorage = localStorage.getItem(GIF_KEY) ?? '{}';
    const gifs = JSON.parse(gifFromLocalStorage);
    console.log(gifs)
    return gifs;
  }

@Injectable({ providedIn: 'root' })
export class GifsService {

  private http = inject(HttpClient);

  trendingGifs = signal<Gif[]>([]);
  trendingGifsloading = signal<boolean>(true);

  searchHistory = signal<Record<string, Gif[]>>(loadFromLocalStrorage());
  searchHistoryKeys = computed(() => Object.keys(this.searchHistory()));


    // LocalStorage
  saveGifsToLocalStorage = effect(() => {
    const HistoryString = JSON.stringify(this.searchHistory())
    localStorage.setItem('gifs', HistoryString)
  });

  constructor() {
    this.loadTrendingGifs();
  }


  loadTrendingGifs() {
    this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`,
      {
        params: {
          api_key: environment.giphyApiKey,
          limit: '25',
          rating: 'G',
        },
      }).subscribe((resp) => {
          const gifs = GifMapper.mapGiphyItemsToGifToArray(resp.data);
          this.trendingGifs.set(gifs);
          console.log(gifs);

      });
  }

  searchGifs(query: string):Observable<Gif[]> {
    return this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/search`,
      {
        params: {
          api_key: environment.giphyApiKey,
          q: query,
          limit: '25',
        },
      }).pipe(
        map(({data}) => data),
        map((items) => GifMapper.mapGiphyItemsToGifToArray(items)),

        //Todo: guardar en el historial
        tap(items => {
          this.searchHistory.update(history => ({
            ...history,
            [query.toLocaleLowerCase()]: items,
          }));
        })
      );
  }

  getHistoryGifs(q:string): Gif[]{
    return this.searchHistory()[q] ?? [];
  }



}
