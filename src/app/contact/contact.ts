import { Component } from '@angular/core';
import { Form } from '../form/form';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-contact',
  imports: [Form,Footer],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {}
