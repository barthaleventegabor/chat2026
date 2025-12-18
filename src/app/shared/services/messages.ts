import { inject, Injectable, signal } from '@angular/core';
import { Database } from '@angular/fire/database';
import { onValue, push, ref,set } from 'firebase/database';

export interface Message {
  id?: string;
  text: string;
  createdAt: number;
}

@Injectable({
  providedIn: 'root',
})
export class MessagesService {

  private db = inject(Database)
  private messagesRef = ref(this.db, 'messages')

  private _messages = signal<Message[]>([]);
  private _error = signal<string | null>(null);
  private _loading = signal(true);

  messages = this._messages.asReadonly()
  error = this._error.asReadonly()
  loading = this._loading.asReadonly()

constructor(){
    onValue(
      this.messagesRef, snapshot =>{

        const val= snapshot.val()  ?? {}
        const list: Message[] = Object.entries(val).map(
          ([id, data]:any) => ({id, ...data})
        )
        list.sort((a,b)=> a.createdAt -b.createdAt)

        this._messages.set(list)
        this._loading.set(false)
      },
      err => {
        this._error.set(err.message)
        this._loading.set(false)
      }
    )
  }

  async add(text: string) {
    const newRef =  push(this.messagesRef);
    await set(newRef, {text:text, createdAt: Date.now()});

  }

}
