import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RosasMinaService } from '../../service/rosas-mina.service';

@Component({
  selector: 'app-perez-crear',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatNativeDateModule,
    MatSnackBarModule,

  ],
  templateUrl: './perez-crear.component.html',
  styleUrl: './perez-crear.component.css'
})
export class PerezCrearComponent {
  minaForm: FormGroup;
  tipoMina = ['Tajo Abierto', 'Subterránea', 'Mixta'];

  constructor(
    private fb: FormBuilder,
    private minaService: RosasMinaService,
    private snackBar: MatSnackBar,
  ) { 
    this.minaForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      fechaInicio: ['', Validators.required],
      tipo: ['', Validators.required],
      produccionAnual: [0]
    });
  }

  registrarMina(): void {
    if (this.minaForm.valid) {
      this.minaService.registrarMina(this.minaForm.value).subscribe({
        next: (mina) => {
          this.snackBar.open('Mina registrada con éxito', 'Cerrar', {
            duration: 3000
          });
          this.minaForm.reset();
        }

      });
    }

  }
}
