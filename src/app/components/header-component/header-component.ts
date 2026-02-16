import {MatButtonModule} from '@angular/material/button';
import { Component } from '@angular/core';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatIconModule,
    MatButtonModule, RouterLink], 
  templateUrl: './header-component.html',
  styleUrl: './header-component.scss',
})
export class HeaderComponent {
  isDarkMode = false;
  paletteId = 0;
  switchMode() {
    if(this.isDarkMode === true) {
      this.isDarkMode = false
    } else {
      this.isDarkMode = true;
      document.body.classList.toggle('dark-body');
    }

  }

  switchPalette() {
    this.paletteId++;
    if (this.paletteId > 2) {
      this.paletteId = 0;

    }
    if (this.paletteId === 1) {
        document.body.classList.add('charteuse-theme');
    } else if (this.paletteId === 2) {
       document.body.classList.remove('charteuse-theme');
       document.body.classList.add('orange-theme');

    } else {
       document.body.classList.remove('charteuse-theme');
       document.body.classList.remove('orange-theme');

    }

  }

}
