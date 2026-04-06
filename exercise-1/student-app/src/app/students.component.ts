import { Component } from '@angular/core';

@Component({
  selector: 'students',
  standalone: true,
  template: `
    <h1>{{ getTitle() }} - {{ getCurrentDate() }}</h1>
    <p>Students component is working!</p>
  `,
})
export class StudentsComponent {
  title = 'Student List';

  getTitle(): string {
    return this.title;
  }

  getCurrentDate(): string {
    return new Date().toLocaleDateString();
  }
}
