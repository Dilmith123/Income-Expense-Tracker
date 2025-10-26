import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { IncomeService } from '../../services/income/income';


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






@Component({
  selector: 'app-update-income',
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
    NzIconModule
  ],
  templateUrl: './update-income.html',
  styleUrl: './update-income.scss'
})
export class UpdateIncome {

  /*id:number = this.activatedRoute.snapshot.params['id'];*/
  id!: number;

  incomeForm!: FormGroup;
  listOfCategory: any[] = ["Salary", "Stocks", "Other"];

  constructor(private fb: FormBuilder,
    private message: NzMessageService,
    private router: Router,
    private incomeService: IncomeService,
    private activatedRoute: ActivatedRoute
  ){}

  ngOnInit(){


    this.id = this.activatedRoute.snapshot.params['id'];

    this.incomeForm = this.fb.group({
      title: [null, Validators.required],
      amount: [null, [Validators.required]],
      date: [null, [Validators.required]],
      category: [null, [Validators.required]],
      description: [null, [Validators.required]],
    })
    this.getIncomeById();
  }

  getIncomeById(){
    this.incomeService.getIncomeById(this.id).subscribe(res=>{
      this.incomeForm.patchValue(res);
    }, error=>{
      this.message.error("Something went wrong", { nzDuration: 5000 });
    })
  }

  submitForm(){
    this.incomeService.updateIncome(this.id, this.incomeForm.value).subscribe(res=>{
      this.message.success("Income updated successfully", { nzDuration: 5000 });
      this.router.navigateByUrl("/income")
    }, error=>{
      this.message.error("Error while updating income", { nzDuration: 5000 });
    })
  }

}
