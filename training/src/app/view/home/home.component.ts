import { Component, OnInit } from '@angular/core';
import { Gato } from 'src/shared/model/gato.model';
import { GatoServiceService } from '../shared/service/gato-service.service';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  allGatos: Gato;

  constructor(public service : GatoServiceService){
    this.allGatos = new Gato();
  }
  ngOnInit(): void {
    this.getFact();
    this.getLen();
  }

  getFact(){
    this.service.getDados().subscribe(data => {
      this.allGatos.fact = data.fact;
      console.log(this.allGatos.fact);
    });
  }
  getLen(){
    this.service.getDados().subscribe(data => {
      this.allGatos.length= data.length;
      console.log('',this.allGatos.length);
    })
  }
}
