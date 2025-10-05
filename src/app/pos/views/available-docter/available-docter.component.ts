import { Component, OnInit } from '@angular/core';
import { format, startOfMonth, endOfMonth, addMonths, subMonths, eachDayOfInterval, isToday, isSameMonth } from 'date-fns';

@Component({
  selector: 'app-available-docter',
  templateUrl: './available-docter.component.html',
  styleUrls: ['./available-docter.component.css']
})
export class AvailableDocterComponent implements OnInit {
  currentMonth: Date;
  daysInMonth: Date[];

  constructor() {
    this.currentMonth = new Date(); // Start with the current date
    this.daysInMonth = this.getDaysInMonth(this.currentMonth);
  }

  ngOnInit(): void {
    // You can also initialize more functionality if needed

  }

  // Function to get days of the month
  getDaysInMonth(month: Date): Date[] {
    const start = startOfMonth(month); // Start of the month
    const end = endOfMonth(month); // End of the month
    return eachDayOfInterval({ start, end });
  }

  // Go to previous month
  prevMonth() {
    this.currentMonth = subMonths(this.currentMonth, 1);
    this.daysInMonth = this.getDaysInMonth(this.currentMonth);
  }

  // Go to next month
  nextMonth() {
    this.currentMonth = addMonths(this.currentMonth, 1);
    this.daysInMonth = this.getDaysInMonth(this.currentMonth);
  }

  // Format the month and year display
  getMonthYear(): string {
    return format(this.currentMonth, 'MMMM yyyy');
  }

  // Check if the day is today
  isToday(day: Date): boolean {
    return isToday(day);
  }

  // Check if the day is in the current month
  isInCurrentMonth(day: Date): boolean {
    return isSameMonth(day, this.currentMonth);
  }

  protected readonly format = format;
}
