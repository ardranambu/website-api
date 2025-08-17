import { Component } from '@angular/core';
import { Api } from '../api';
import { Card } from "../card/card";

@Component({
  selector: 'app-home',
  imports: [Card],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  constructor(private api:Api){}

  items:any=[]
  ngOnInit(){

    this.api.getProducts().then(res=>this.items=res.products)
  }

}
