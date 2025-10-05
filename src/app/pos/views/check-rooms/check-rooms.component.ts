// @ts-ignore
// @ts-ignore

import {Component, OnDestroy, OnInit} from '@angular/core';
import {interval, Subscription} from "rxjs";

@Component({
  selector: 'app-check-rooms',
  templateUrl: './check-rooms.component.html',
  styleUrls: ['./check-rooms.component.css']
})
export class CheckRoomsComponent implements OnInit, OnDestroy{
    hours: number = 5;
    minutes: number = 25;
    seconds: number = 30;

    private timerSubscription!: Subscription;

    ngOnInit(): void {
        const timer$ = interval(1000); // Emits every second

        this.timerSubscription = timer$.subscribe(() => {
            if (this.seconds > 0) {
                this.seconds--;
            } else {
                if (this.minutes > 0) {
                    this.minutes--;
                    this.seconds = 59;
                } else if (this.hours > 0) {
                    this.hours--;
                    this.minutes = 59;
                    this.seconds = 59;
                } else {
                    // Timer finished
                    this.timerSubscription.unsubscribe();
                }
            }
        });
    }

    ngOnDestroy(): void {
        if (this.timerSubscription) {
            this.timerSubscription.unsubscribe();
        }
    }
}
