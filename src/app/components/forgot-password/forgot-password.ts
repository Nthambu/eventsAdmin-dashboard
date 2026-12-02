import { Component, OnInit, signal } from '@angular/core';
import { ReactFooterWrapperComponent } from '../../shared/react-div/react-div-wrapper.component';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactFooterWrapperComponent,ReactiveFormsModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword implements OnInit {
  private readonly emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  otpSent:boolean = false;
  forgotPasswordForm!:FormGroup;
 
  constructor(private readonly fb: FormBuilder, private toastService: ToastrService, private router: Router, private authService: Auth) {}
ngOnInit(){
  this.initializeForm();
}
initializeForm(){
  this.forgotPasswordForm=this.fb.group({
    email:['',[Validators.required,Validators.pattern(this.emailPattern)]],
  })
}
verifyEmailAndsendOtp():void{
   const formValues=this.forgotPasswordForm.value;
   const email=formValues.email;
const payload = { email: email };
this.authService.verifyEmail(payload).subscribe({
  next:async (res)=>{
    this.otpSent=true;
    this.toastService.success(res?.message ?? 'OTP has been sent successfully!');
    await this.router.navigate(['/reset-password']);
   this.authService.activeEmail.set(email);
  },
  error:(err)=>{
    this.otpSent=false;
    this.toastService.error(err.error?.message ?? 'Failed to verify email. Try again later!');
  }
})
 
}
routeToLogin():void{
  this.router.navigate(['/login']);
}
updatePassword():void{
  this.forgotPasswordForm.markAllAsTouched();
 if(this.forgotPasswordForm.invalid){
  this.toastService.error('Please fill all required fields correctly!');
  return;
 }

this.verifyEmailAndsendOtp()
}
}
