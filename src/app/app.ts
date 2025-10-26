import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';

import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { ReactiveFormsModule } from '@angular/forms';





@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, 
    RouterLinkWithHref,
    NzLayoutModule,
    NzMenuModule,
    NzIconModule,
    ReactiveFormsModule,
   

    
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('expense web');
}
