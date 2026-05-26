import { Component } from '@angular/core';
import { LearningCard } from './components/learning-card/learning-card';
import { PageHeader } from './components/page-header/page-header';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PageHeader, LearningCard],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {

}

