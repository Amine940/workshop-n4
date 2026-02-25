import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrls: ['./suggestion-form.component.css']
})
export class SuggestionFormComponent implements OnInit {

  suggestionForm!: FormGroup;

  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.suggestionForm = this.fb.group({

      title: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('^[A-Z][a-zA-Z]*$')
      ]],

      description: ['', [
        Validators.required,
        Validators.minLength(30)
      ]],

      category: ['', Validators.required],

      // Champs readonly (désactivés)
      date: [{ value: new Date(), disabled: true }],

      status: [{ value: 'en attente', disabled: true }]
    });
  }

  onSubmit(): void {

    if (this.suggestionForm.valid) {

      const suggestion = {
        id: Date.now(), // id auto
        ...this.suggestionForm.getRawValue(), // récupère même champs désactivés
        nbLikes: 0 // valeur par défaut
      };

      console.log("Suggestion ajoutée :", suggestion);

      // 🔥 Redirection vers la liste
      this.router.navigate(['/']);
    }
  }

}