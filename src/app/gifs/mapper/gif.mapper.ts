import type { GiphyItem } from '../interfaces/giphy.interfaces';
import { Gif } from '../interfaces/gif.interface';


export class GifMapper {
  static mapGiphyItemToGif(item: GiphyItem): Gif {
    return {
      id: item.id,
      tittle: item.title,
      url: item.images.fixed_height.url,
    };
  }

  static mapGiphyItemsToGifToArray(items: GiphyItem[]): Gif[] {
    return items.map(this.mapGiphyItemToGif);
  }
}
