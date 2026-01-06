import { GifsService } from './../../services/gifs.service';
import {Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';
import { GifList } from "../../components/gif-list/gif-list";

@Component({
  selector: 'app-gifs-history',
  imports: [GifList],
  templateUrl: './gifs-history.html',
})
export default class GifsHistory {

  GifsService = inject(GifsService)

  q = toSignal(
    inject(ActivatedRoute).params.pipe(map(params => params['q']))
);

  gifsByKey = computed(() =>{
    return this.GifsService.getHistoryGifs(this.q())
  })
}
