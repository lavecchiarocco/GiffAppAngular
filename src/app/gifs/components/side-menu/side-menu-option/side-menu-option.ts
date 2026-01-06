import { GifsService } from './../../../services/gifs.service';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";

interface MenuOption {
  icon: string;
  label: string;
  route: string;
  sublabel: string;
}


@Component({
  selector: 'gifs-side-menu-option',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu-option.html',
})
export class SideMenuOptionComponent{
  menuOptions: MenuOption[] = [
    {
      icon: 'fa-solid fa-chart-line',
      label: 'Trending GIFs',
      route: '/dashboard/trending',
      sublabel: 'Gifs populares',
    },
     {
      icon: 'fa-solid fa-magnifying-glass',
      label: 'Search GIFs',
      route: '/dashboard/search',
      sublabel: 'Buscar gifs',
    },
  ];

  GifsService = inject(GifsService);

}
