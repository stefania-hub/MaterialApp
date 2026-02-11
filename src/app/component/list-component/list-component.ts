import { Component, inject } from '@angular/core';
import { Yugiservice } from '../../services/yugi-service/yugiservice';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-list',
  imports: [MatCardModule],
  templateUrl: './list-component.html',
  styleUrl: './list-component.scss',
})
export class ListComponent {

  yugiServ = inject(Yugiservice);


 
  }


