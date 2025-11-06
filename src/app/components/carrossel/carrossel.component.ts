import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import * as LucideIcons from 'lucide-angular';

@Component({
  selector: 'app-carrossel',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './carrossel.component.html',
  styleUrls: ['./carrossel.component.scss']
})
export class CarrosselComponent implements OnInit, OnDestroy {
  currentIndex = signal(0);

  readonly ChevronLeft = LucideIcons.ChevronLeft;
  readonly ChevronRight = LucideIcons.ChevronRight;

  slides = [
    { id: 1, title: 'Polimento Automotivo', description: 'Deixe seu carro brilhando', image: 'assets/apresentacao/polimento-automotivo.png' },
    { id: 2, title: 'Higienização Automotiva', description: 'Ambiente limpo e saudável', image: 'assets/apresentacao/higienizacao-automotiva.png' },
    { id: 3, title: 'Proteção Automotiva', description: 'Proteja a pintura do seu veículo', image: 'assets/apresentacao/protecao-automotiva.png' }
  ];

  private autoplayInterval: any;
  private touchStartX = 0;
  private touchEndX = 0;

  ngOnInit(): void {
    this.startAutoplay();
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
  }

  private startAutoplay(): void {
    this.autoplayInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  private stopAutoplay(): void {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
    }
  }

  nextSlide(): void {
    this.currentIndex.set((this.currentIndex() + 1) % this.slides.length);
    this.stopAutoplay();
    this.startAutoplay();
  }

  prevSlide(): void {
    this.currentIndex.set((this.currentIndex() - 1 + this.slides.length) % this.slides.length);
    this.stopAutoplay();
    this.startAutoplay();
  }

  goToSlide(index: number): void {
    this.currentIndex.set(index);
    this.stopAutoplay();
    this.startAutoplay();
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  onTouchEnd(event: TouchEvent): void {
    this.touchEndX = event.changedTouches[0].screenX;
    this.handleSwipe();
  }

  private handleSwipe(): void {
    const diff = this.touchStartX - this.touchEndX;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        this.nextSlide();
      } else {
        this.prevSlide();
      }
    }
  }
}
