import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Image2 } from './image2';

describe('Image2', () => {
  let component: Image2;
  let fixture: ComponentFixture<Image2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Image2],
    }).compileComponents();

    fixture = TestBed.createComponent(Image2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
