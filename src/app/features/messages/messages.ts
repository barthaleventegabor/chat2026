import { Component, inject } from '@angular/core';
import { MessagesService } from '../../shared/services/messages';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-messages',
  imports: [CommonModule, FormsModule],
  templateUrl: './messages.html',
  styleUrl: './messages.css',
})
export class Messages {
  private messageStore = inject(MessagesService)

  newMessage = ''
  messages = this.messageStore.messages
  
  async add() {
    await this.messageStore.add(this.newMessage);
    this.newMessage = '';
  }


}
