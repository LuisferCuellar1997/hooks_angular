import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { Menubar, MenubarModule } from 'primeng/menubar';

@Component({
  selector: 'component-navbar',
  imports: [RouterLink, RouterLinkActive, Menubar],
  templateUrl: './navbar.html',
  styles: `
    nav{
      display:flex;
      gap:1rem;
      justify-content:center;
      align-items:center;
    }

    .active-link{
      color:#341162;
      font-weight:bold
    }
  `,
})
export class Navbar {

  constructor(private router: Router){

  }
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      {
        label: 'Home',
        icon: 'pi pi-home',
        routerLink: ['/home'],
        routerLinkActiveOptions:true
      },
      {
        label: 'About',
        icon: 'pi pi-star',
        routerLink:['/about'],
        routerLinkActiveOptions:true
      },
      {
        label: 'Contact',
        icon: 'pi pi-envelope',
        routerLink:['/contact']
      },
    ];
  }

  isActive(path: string): boolean {
    return this.router.isActive(path, {
      paths: 'exact',
      queryParams: 'ignored',
      fragment: 'ignored',
      matrixParams: 'ignored',
    });
  }
}
