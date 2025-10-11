import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

import { DlmsCmdInfo } from '../dlms-cmd-info.model';
import { DlmsDataType, dlmsAllTypes } from '../dlms-data-type.model';

@Component({
  selector: 'app-add-cmds',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './add-cmds.component.html',
  styleUrl: './add-cmds.component.css'
})
export class AddCmdsComponent {
  dataTypes = Object.values(DlmsDataType);

  commandForm : DlmsCmdInfo = {
    classId: '',
    obis: '',
    attribute: '',
    dataType: '' as keyof typeof DlmsDataType,
    description: ''
  };

  onSubmit() {
    console.log('Command to add:', this.commandForm);
    // Here you would typically send the commandForm data to a backend service
  }
}
