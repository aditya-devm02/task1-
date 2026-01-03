import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Person } from '../../models/person.model';
import { PersonService } from '../../services/person.service';

@Component({
  selector: 'app-person-list',
  templateUrl: './person-list.component.html',
  styleUrls: ['./person-list.component.css']
})
export class PersonListComponent implements OnInit {
  people: Person[] = [];
  loading = false;
  errorMessage = '';

  constructor(
    private personService: PersonService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadPeople();
  }

  loadPeople(): void {
    this.loading = true;
    this.errorMessage = '';
    this.personService.getAllPeople().subscribe(
      (data: Person[]) => {
        this.people = data;
        this.loading = false;
      },
      (error) => {
        this.errorMessage = 'Error loading people. Please check if the API is running.';
        this.loading = false;
        console.error('Error loading people:', error);
      }
    );
  }

  editPerson(id: number): void {
    this.router.navigate(['/edit', id]);
  }

  deletePerson(id: number): void {
    if (confirm('Are you sure you want to delete this person?')) {
      this.personService.deletePerson(id).subscribe(
        () => {
          this.loadPeople(); // Reload the list after deletion
        },
        (error) => {
          this.errorMessage = 'Error deleting person. Please try again.';
          console.error('Error deleting person:', error);
        }
      );
    }
  }
}

