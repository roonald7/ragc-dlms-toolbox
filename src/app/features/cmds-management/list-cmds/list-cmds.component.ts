import { Component } from '@angular/core';

import { DlmsCmdInfo } from '../dlms-cmd-info.model';
import { DlmsDataType } from '../dlms-data-type.model';

@Component({
  selector: 'app-list-cmds',
  standalone: true,
  imports: [],
  templateUrl: './list-cmds.component.html',
  styleUrl: './list-cmds.component.css'
})
export class ListCmdsComponent {
  commands: DlmsCmdInfo[] = [
    { classId: '1', obis: '1-0:1.8.0', attribute: '2', dataType: DlmsDataType.Integer, description: 'Energia ativa total' },
    { classId: '3', obis: '1-0:2.8.0', attribute: '2', dataType: DlmsDataType.Float32, description: 'Energia reativa total' }
  ];
}
