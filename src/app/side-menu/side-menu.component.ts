import { Component } from '@angular/core';
import { SideMenuItem } from './side-menu.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './side-menu.component.html',
  styleUrl: './side-menu.component.css'
})
export class SideMenuComponent {
  menuItems : SideMenuItem[] = [
    { label: 'Readings', route: '/readings'},
    { label: 'Commands Management', route: '/commands-management'},
    { label: 'Settings', route: '/settings'}
  ]
}
