import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[heroName]',
  standalone: true,
  providers: [{ provide: NG_VALIDATORS, useExisting: HeroNameValidatorDirective, multi: true }],
})
export class HeroNameValidatorDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    const value = (control.value ?? '').toString().trim();
    if (!value) return null;

    if (value.toLowerCase().includes('g')) {
      return { heroName: { reason: 'forbidden-letter-g' } };
    }

    return null;
  }
}

