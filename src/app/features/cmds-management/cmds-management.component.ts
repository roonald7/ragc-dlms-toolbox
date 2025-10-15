import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';

import { DlmsCmdInfo } from './dlms-cmd-info.model';
import { DlmsDataType } from './dlms-data-type.model';
import { RouterLink } from "@angular/router";
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import { AddCmdsComponent } from './add-cmds/add-cmds.component';

@Component({
  selector: 'app-cmds-management',
  standalone: true,
  imports: [MatIconModule, MatMenuModule, MatButtonModule, RouterLink],
  templateUrl: './cmds-management.component.html',
  styleUrl: './cmds-management.component.css'
})
export class CmdsManagementComponent {
  readonly dialog = inject(MatDialog);

  isAddingCmd = false;

  commands: DlmsCmdInfo[] = [
      { classId: '1', obis: '1-0:1.8.0', attribute: '2', dataType: DlmsDataType.Integer, description: 'Energia ativa total' },
      { classId: '3', obis: '1-0:2.8.0', attribute: '2', dataType: DlmsDataType.Float32, description: 'Energia reativa total' }
    ];
  
  onAdd(): void {
    const dialogRef = this.dialog.open(AddCmdsComponent);

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
    });

    console.log('Add command');
  }

  onEdit(cmd: DlmsCmdInfo): void {
    console.log('Edit command', cmd);
  }

  onRemove(cmd: DlmsCmdInfo): void {
    console.log('Remove command', cmd);
  }
}
