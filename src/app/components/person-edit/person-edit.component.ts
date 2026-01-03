import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Person } from '../../models/person.model';
import { PersonService } from '../../services/person.service';

@Component({
  selector: 'app-person-edit',
  templateUrl: './person-edit.component.html',
  styleUrls: ['./person-edit.component.css']
})
export class PersonEditComponent implements OnInit {
  person: Person = {
    name: '',
    email: '',
    phone: '',
    age: undefined
  };
  personId: number | null = null;
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private personService: PersonService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.personId = +id;
      this.loadPerson();
    }
  }

  loadPerson(): void {
    if (this.personId) {
      this.loading = true;
      this.errorMessage = '';
      this.personService.getPersonById(this.personId).subscribe(
        (data: Person) => {
          this.person = data;
          this.loading = false;
        },
        (error) => {
          this.errorMessage = 'Error loading person details. Please try again.';
          this.loading = false;
          console.error('Error loading person:', error);
        }
      );
    }
  }

  onSubmit(): void {
    if (!this.person.name || !this.person.email) {
      this.errorMessage = 'Name and Email are required fields.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    if (this.personId) {
      // Update existing person
      this.personService.updatePerson(this.personId, this.person).subscribe(
        (data: Person) => {
          this.successMessage = 'Person updated successfully!';
          this.loading = false;
          setTimeout(() => {
            this.router.navigate(['/list']);
          }, 1500);
        },
        (error) => {
          this.errorMessage = 'Error updating person. Please try again.';
          this.loading = false;
          console.error('Error updating person:', error);
        }
      );
    } else {
      // Create new person
      this.personService.createPerson(this.person).subscribe(
        (data: Person) => {
          this.successMessage = 'Person created successfully!';
          this.loading = false;
          setTimeout(() => {
            this.router.navigate(['/list']);
          }, 1500);
        },
        (error) => {
          this.errorMessage = 'Error creating person. Please try again.';
          this.loading = false;
          console.error('Error creating person:', error);
        }
      );
    }
  }

  cancel(): void {
    this.router.navigate(['/list']);
  }
}

