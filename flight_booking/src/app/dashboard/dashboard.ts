import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FlightService } from '../flight.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {

  search = {
    from: '',
    to: '',
    date: '',
    minPrice: '',
    maxPrice: ''
  };

  filteredFlights: any[] = [];

  constructor(private flightService: FlightService) {}

  searchFlights() {

    if (this.search.minPrice > this.search.maxPrice) {
      alert("Min price cannot be greater than Max price");
      return;
    }

    this.flightService.getFlights(this.search).subscribe({
      next: (data) => {
        this.filteredFlights = data;
      },
      error: () => {
        alert('Error fetching flights');
      }
    });
    
  }
}