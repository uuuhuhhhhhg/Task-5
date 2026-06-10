import { Component } from '@angular/core';
import { Image2 } from "../image2/image2";
import { Image3 } from "../image3/image3";

@Component({
  selector: 'app-accordion',
  imports: [Image2,Image3],
  templateUrl: './accordion.html',
  styleUrl: './accordion.css',
})
export class Accordion {}
