import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent {

  editando = false;

  form = {
    nombre: 'Admin',
    telefono: '09876895432',
    email: 'admin@admin.com',
    direccion: 'Calle Sucre'
  };

  datosOriginales = { ...this.form };

  editar() {
    this.editando = true;
  }

  guardar() {
    const confirmar = confirm('¿Guardar cambios?');

    if (confirmar) {
      this.datosOriginales = { ...this.form };
      this.editando = false;
    } else {
      this.form = { ...this.datosOriginales };
      this.editando = false;
    }
  }
}