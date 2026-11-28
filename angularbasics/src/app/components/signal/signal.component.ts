import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.component.html',
  styleUrl: './signal.component.css'
})
export class SignalComponent {

  // how to use signal in angular 16
  count=signal(0);
  double=computed(()=>this.count()*2)


  increment()
  {
    this.count.set(this.count()+1)
  }


  decrement()
  {
    this.count.set(this.count()-1)
  }


  substract10()
  {
    this.count.update(v=>v-10)
  }


  constructor()
  {
       effect(()=>console.log("Hello",this.count()))
  }



  
}
