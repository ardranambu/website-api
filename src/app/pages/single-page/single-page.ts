import { Component } from '@angular/core';
import{Api}from '../../api';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-single-page',
  imports: [],
  templateUrl: './single-page.html',
  styleUrl: './single-page.css'
})
export class SinglePage {
  constructor(private api:Api,private router:ActivatedRoute){}

 product:any=[]
  ngOnInit(){

    let id = this.router.snapshot.params['id']

    this.api.getProductsById(id).then(res=>this.product=res)
  }

}


