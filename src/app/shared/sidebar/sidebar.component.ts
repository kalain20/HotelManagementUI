import { Component } from '@angular/core';
import { MatSidenavModule  } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from '../header/header.component';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  imports: [MatSidenavModule, MatListModule, MatIconModule, HeaderComponent, RouterOutlet], 


})
export class SidebarComponent {
  menuItems = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Clients', icon: 'people', route: '/clients' },
    { label: 'Check-in / Check-out', icon: 'login', route: '/checkin' },
    { label: 'Facturation', icon: 'receipt_long', route: '/facturation' },
    { label: 'Rapports', icon: 'bar_chart', route: '/rapports' }
  ];
}