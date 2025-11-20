import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { RosasMinaService } from '../../service/rosas-mina.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perez-listar',
  standalone: true,
  imports: [CommonModule,
    MatTableModule,
    MatPaginatorModule,
    
  ],
  templateUrl: './perez-listar.component.html',
  styleUrl: './perez-listar.component.css'
})
export class PerezListarComponent implements OnInit {
  dataSource = new MatTableDataSource();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  
  constructor(private minaService: RosasMinaService, private router: Router) { }

  ngOnInit(): void {
    this.minaService.listarMinas().subscribe({
      next: (minas) => {
        this.dataSource.data = minas;
        this.dataSource.paginator = this.paginator;
      },
      error: (err) => {
        console.error('Error al cargar las minas', err);
      }
    }); 
  }

}
