import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-handling-2',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './form-handling-2.component.html',
  styleUrl: './form-handling-2.component.css'
})
export class FormHandling2Component {

    formGroup!:FormGroup;

    constructor(private formBuilder : FormBuilder){}

    ngOnInit()
    {
       this.formGroup= this.formBuilder.group({
          name:["Nisha"],
          age:[12],
          password:["User@123"],
          email:["nisha@gmail.com"]
        })
    }


    onSubmit()
    {
        console.log("Form submitted",this.formGroup)
    }



}
