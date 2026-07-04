import { NgFor } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Student-Form-2';

  @ViewChild('StudentForm') StudentForm !: NgForm

  GenderArr =[
    {Gender:'Male',},
    {Gender: 'Female'},
    {Gender:'Other'}];

    courseArr = [
        'Angular',
        'React',
        'Vue',
        'NodeJS'
]

    onStdSubmit(){
      if(this.StudentForm.invalid){
        this.StudentForm.form.markAllAsTouched()
        return
      }
      console.log(this.StudentForm)
      console.log(this.StudentForm.value)
    }
}
