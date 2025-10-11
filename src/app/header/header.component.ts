import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  userIsAuthenticated = false;

  onLogin() {
    this.userIsAuthenticated = true;
  }
  
  onLogout() {
    this.userIsAuthenticated = false;
  }

  onSignUp() {
    this.userIsAuthenticated = false;
  }
}
