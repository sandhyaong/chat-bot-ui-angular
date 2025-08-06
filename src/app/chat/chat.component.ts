import { Component } from '@angular/core';
import { ChatServiceService } from './chat-service.service';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [  CommonModule,
    FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css'
})
export class ChatComponent {
  messages: { sender: string; text: string }[] = [];
  userMessage = '';

  constructor(private chatService: ChatServiceService) {}
  ngOnInit() {
    this.loadChatHistory();
  }

  loadChatHistory() {
    this.chatService.getChatHistory().subscribe((chats) => {
      console.log(chats,"History")
      // this.messages = chats.map((chat: any) => [
      //   { sender: 'User', text: chat.userMessage },
      //   { sender: 'Bot', text: chat.botResponse },
      // ]).flat();
    });
  }
  sendMessage() {
    if (this.userMessage.trim() === '') return;

    this.messages.push({ sender: 'User', text: this.userMessage });

    this.chatService.sendMessage(this.userMessage).subscribe((response) => {
      this.messages.push({ sender: 'Bot', text: response.response });
    });

    this.userMessage = '';
  }
}
