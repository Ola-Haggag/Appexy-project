import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  isDark = false;
  toggletheme(){
    this.isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme" , this.isDark? "dark" : "light");
  }
}
