import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Image3 } from './image3';

describe('Image3', () => {
  let component: Image3;
  let fixture: ComponentFixture<Image3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Image3],
    }).compileComponents();

    fixture = TestBed.createComponent(Image3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
