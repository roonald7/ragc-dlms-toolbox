import { Component } from '@angular/core';

import { HeaderComponent } from "./header/header.component";
import { SideMenuComponent } from "./side-menu/side-menu.component";
import { FooterComponent } from "./footer/footer.component";
import { ScreenContentComponent } from "./screen-content/screen-content.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, SideMenuComponent, FooterComponent, ScreenContentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ragc-dlms-toolbox';
}
