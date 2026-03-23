import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'diverFilter',

})
export class DiverFilterPipe implements PipeTransform {

 transform(divers: any[], filter: string | null): any {
    if(!divers || ! filter) {
      return divers
    }    
    return divers.filter( diver => 
      diver.nev.toLowerCase()
      .includes(filter.toLowerCase())
    );
  }

}
