import { Component } from '@angular/core';
import { SideMenuHeaderComponent } from "./side-menu-header/side-menu-header";
import { SideMenuOptionComponent } from "./side-menu-option/side-menu-option";


@Component({
  selector: 'gifs-side-menu',
  imports: [SideMenuHeaderComponent, SideMenuOptionComponent],
  templateUrl: './side-menu.html',

})
export class SideMenuComponent { }
