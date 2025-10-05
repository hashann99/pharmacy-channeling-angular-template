import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorChannelComponent } from './doctor-channel.component';

describe('DoctorChannelComponent', () => {
  let component: DoctorChannelComponent;
  let fixture: ComponentFixture<DoctorChannelComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DoctorChannelComponent]
    });
    fixture = TestBed.createComponent(DoctorChannelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
