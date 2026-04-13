import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  users: any[] = [];

  register(user: any) {
    this.users.push(user);
    alert('Registration Successful');
  }

  login(data: any): boolean {
    const user = this.users.find(
      u => u.email === data.email && u.password === data.password
    );

    if (user) {
      return true;
    } else {
      return false;
    }
  }
}