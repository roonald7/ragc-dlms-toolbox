import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-cmds-management',
  standalone: true,
  imports: [MatTabsModule, RouterLink, RouterOutlet, RouterLinkActive],
  templateUrl: './cmds-management.component.html',
  styleUrl: './cmds-management.component.css'
})
export class CmdsManagementComponent {
}
