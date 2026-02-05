import { Component, inject, input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-page',
  standalone: true,
  imports: [],
  templateUrl: './page.html',
  styleUrl: './page.css',
})
export class PageComponent implements OnInit {
  // this is angular signal
  // pageId is a input signal of the string that coming from the url
  pageId = input.required<string>() 
  search = input.required<string>() 
  
  router = inject(Router)

  route = inject(ActivatedRoute)
  ngOnInit(): void {
    console.log(this.router)
    console.log(this.route.queryParams)
  }
    // limit = input<string>()
}
