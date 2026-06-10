import { Component } from '@angular/core';
import { Carousel } from "../carousel/carousel";
import { Image } from '../image/image';

@Component({
  selector: 'app-home',
  imports: [Carousel,Image],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
