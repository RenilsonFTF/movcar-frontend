import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import * as LucideIcons from 'lucide-angular';

@Component({
  selector: 'app-contato',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './contato.component.html',
  styleUrls: ['./contato.component.scss']
})
export class ContatoComponent {
  readonly MessageCircle = LucideIcons.MessageCircle;
  readonly Phone = LucideIcons.Phone;
  readonly MapPin = LucideIcons.MapPin;
}
