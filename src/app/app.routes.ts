import { Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { ReadingsComponent } from './features/readings/readings.component';
import { CmdsManagementComponent } from './features/cmds-management/cmds-management.component';
import { SettingsComponent } from './features/settings/settings.component';
import { ListCmdsComponent } from './features/cmds-management/list-cmds/list-cmds.component';
import { AddCmdsComponent } from './features/cmds-management/add-cmds/add-cmds.component';
import { EditCmdsComponent } from './features/cmds-management/edit-cmds/edit-cmds.component';
import { RemoveCmdsComponent } from './features/cmds-management/remove-cmds/remove-cmds.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'readings', component: ReadingsComponent },
    { path: 'settings', component: SettingsComponent },
    {
        path: 'commands-management', component: CmdsManagementComponent, 
        children: [
            { 'path': '', redirectTo: 'list', pathMatch: 'full' },
            {
                'path': 'list', component: ListCmdsComponent
            },
            {
                'path': 'add', component: AddCmdsComponent
            },
            {
                'path': 'edit', component: EditCmdsComponent
            },
            {
                'path': 'remove', component: RemoveCmdsComponent
            }
        ]
    },
];
