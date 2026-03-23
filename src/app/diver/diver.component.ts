import { Component, inject } from '@angular/core';
import { DiverService } from '../shared/diver.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DiverFilterPipe } from '../shared/pipe/diver-filter-pipe';

@Component({
  selector: 'app-diver',
  imports: [DiverFilterPipe, ReactiveFormsModule],
  templateUrl: './diver.component.html',
  styleUrl: './diver.component.css',
})
export class DiverComponent {
  diverService = inject(DiverService)
  diverList : any
  nameFilter = new FormControl('')

  ngOnInit(){
    this.getDivers()
  }

  getDivers(){
    this.diverService.getDivers().subscribe({
      next: (result) => {
        console.log(result)
        this.diverList = result
      },
      error: () => {}
    })   
  }
}
