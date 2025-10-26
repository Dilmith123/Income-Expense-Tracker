import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';


import { CommonModule } from '@angular/common'; 
import { ReactiveFormsModule } from '@angular/forms';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { IncomeService } from '../../services/income/income';





@Component({
  selector: 'app-income',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzCardModule,
    NzFormModule,
    NzInputModule,
    NzButtonModule,
    NzDatePickerModule,
    NzSelectModule,
    NzGridModule,
    NzIconModule,
    RouterLink
],
  templateUrl: './income.html',
  styleUrl: './income.scss'
})
export class Income {


  incomes :any;

  incomeForm!: FormGroup;
  listOfCategory: any[] = ["Salary", "Stocks", "Other"];

  constructor(private fb: FormBuilder,
    private message: NzMessageService,
    private router: Router,
    private incomeService: IncomeService,
  ){}

  ngOnInit(){
    this.getAllIncomes();
    this.incomeForm = this.fb.group({
      title: [null, Validators.required],
      amount: [null, [Validators.required]],
      date: [null, [Validators.required]],
      category: [null, [Validators.required]],
      description: [null, [Validators.required]],
    })
  }

  submitForm(){
    this.incomeService.postIncome(this.incomeForm.value).subscribe(res=>{
      this.message.success("Income posted successfully", { nzDuration: 5000 });
      this.getAllIncomes();
    }, error=>{
      this.message.error("Error while posting income", { nzDuration: 5000 });
    })
  }

  getAllIncomes(){
    this.incomeService.getAllIncomes().subscribe(res=>{
      this.incomes = res;
    }, error=>{
      this.message.error("Error fetching incomes", { nzDuration: 5000 });
    })
  }

  deleteIncome(id:number){
    this.incomeService.deleteIncome(id).subscribe(res=>{
      this.message.success("Income deleted successfully", { nzDuration: 5000 });
      this.getAllIncomes();
    }, error=>{
      this.message.error("Error while deleting income", { nzDuration: 5000 });
    })
  }
}
