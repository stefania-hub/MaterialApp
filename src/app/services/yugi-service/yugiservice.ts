import { Injectable, signal } from '@angular/core';
import { Card } from '../../model/card';

@Injectable({
  providedIn: 'root',
})
export class Yugiservice {

  url= "https://db.ygoprodeck.com/api/v7/cardinfo.php?name=Decode%20Talker"

  cards = signal<Card[]>([]);

  constructor() {
    this.getCard();
   }



  getCard(){
   fetch(this.url)
    .then(response => response.json())
    .then(result => this.cards.set(result.data));
  }
  
}
