import { Component,ChangeDetectorRef } from '@angular/core';
import { Api } from '../api';
import { Productcard } from '../productcard/productcard';


@Component({
  selector: 'app-product',
  imports: [Productcard],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products: any;
  constructor(private api: Api, private cdr: ChangeDetectorRef){ }

  ngOnInit(){ 
    this.api.getAllProducts().subscribe((res: any)=>{
       this.products=res;
       this.cdr.detectChanges()
    })
  }
}
