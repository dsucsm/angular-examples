import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Navmain } from './navmain';

describe('Navmain', () => {
  let component: Navmain;
  let fixture: ComponentFixture<Navmain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navmain],
    }).compileComponents();

    fixture = TestBed.createComponent(Navmain);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
