import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';
import { OutletContext } from '@angular/router';
import { EmitterVisitorContext } from '@angular/compiler';

const randomUserIndex = Math.floor(Math.random() * DUMMY_USERS.length);

interface User {
  id: string;
  name: string;
  avatar: string;
}

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  // @Input({ required: true }) name?: string;
  // @Input({ required: true }) avatar?: string;
  // @Input({ required: true }) id? : string;

  @Input() user? : User;
  @Output() select = new EventEmitter<string>();


  get imageLink() {
    return 'assets/users/' + this.user?.avatar;
  }

  onSelectUser() {
    this.select.emit(this.user?.id);
  }
}
