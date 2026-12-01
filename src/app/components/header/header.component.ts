import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { environment } from '../../../environments/environment';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [],
})
export class HeaderComponent  implements OnInit {

  isUnderConstruction: WritableSignal<boolean> = signal(environment.underConstruction);

  constructor() { 

  }

  ngOnInit() {}

}
