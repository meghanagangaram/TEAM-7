import { Component, OnInit } from '@angular/core';
import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-notes',
  templateUrl: './notes.component.html',
  styleUrls: ['./notes.component.css'],
})
export class NotesComponent implements OnInit {
  title = '';
  content = '';
  notes: any[] = [];

  constructor(private notesService: NotesService) {}

  ngOnInit(): void {
    this.getNotes();
  }

  addNote(): void {
    const note = { title: this.title, content: this.content };
    this.notesService.addNote(note).subscribe(() => {
      this.getNotes();
      this.title = '';
      this.content = '';
    });
  }

  getNotes(): void {
    this.notesService.getNotes().subscribe((data: any) => (this.notes = data));
  }

  deleteNote(id: string): void {
    this.notesService.deleteNote(id).subscribe(() => this.getNotes());
  }
}
