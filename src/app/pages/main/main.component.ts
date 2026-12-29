import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { SpinnerComponent } from '../../spinner/spinner.component';
import { StarPipe } from '../../star.pipe';
import { HeroNameValidatorDirective } from '../../validators/hero-name.validator';

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [CommonModule, FormsModule, StarPipe, SpinnerComponent, HeroNameValidatorDirective],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css',
})
export class MainComponent {
  user = '';
  surname = '';
  isSubmitting = false;
  heroes: string[] = [];

  onSubmit(form: NgForm) {
    if (!form.valid) return;
    const name = this.user.trim();
    if (!name) return;

    this.isSubmitting = true;

    console.log('Отправлена форма:', form.value);

    setTimeout(() => {
      this.heroes = [name, ...this.heroes];
      this.user = '';
      this.isSubmitting = false;
    }, 1200);
  }
}

