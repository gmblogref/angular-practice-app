import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-learning-card',
    standalone: true,
    imports: [],
    templateUrl: './learning-card.html',
    styleUrl: './learning-card.css'
})
export class LearningCard {
    @Input() title = '';
    @Input() description = '';
}