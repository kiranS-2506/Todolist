import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ToDoList';
  task:string = ""
  TaskList:string[] = []
  Ctasks:string[] = []

  InputTask(event:any){
    //console.log(event.target.value)
    this.task = event.target.value
  }
  AddTask(){
    if (this.task==""){
      alert("plese Enter a task")
    }
    else{

      this.TaskList.push(this.task)
      
      // console.log(this.TaskList)
       let v:any = document.getElementById('inp')
       v.value = ""
       this.task = ""
       

    }

  }
  CompletedTask(ind:any){
    setTimeout(()=>{
      this.Ctasks.push(this.TaskList[ind])
      this.TaskList.splice(ind,1);

  },500)

  }
  DeleteTask(ind:any){
    this.TaskList.splice(ind,1);
  }

}
