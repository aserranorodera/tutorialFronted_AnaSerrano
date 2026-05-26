import { Component, OnInit, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ClientService } from '../clients.service';
import { Client } from '../model/Clients';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSnackBar } from '@angular/material/snack-bar';


/*
Esta clase es un componente de Angular que sirve para crear o editar un cliente 
dentro de un diálogo (popup) usando Angular Material.
*/
@Component({
    selector: 'app-category-edit',
    standalone: true,
    imports: [
      FormsModule, 
      ReactiveFormsModule, 
      MatFormFieldModule, 
      MatInputModule, 
      MatButtonModule,
      MatSnackBarModule
   ],
    templateUrl: './clients-edit.html',
    styleUrl: './clients-edit.scss'
})
export class ClientsEdit implements OnInit {
    client: Client;

    constructor(
        public dialogRef: MatDialogRef<ClientsEdit>,
        @Inject(MAT_DIALOG_DATA) public data: {client : Client},
        private clientService: ClientService,


        private snackBar: MatSnackBar
    ) {}


    ngOnInit(): void {
        this.client = this.data.client ? Object.assign({}, this.data.client) : new Client();
    }

    onSave() {

      if (!this.client.name || this.client.name.trim() === '') {
        return;
      }

      this.clientService.saveClient(this.client).subscribe(() => {
        this.dialogRef.close();
      },
      (error) => {
        this.snackBar.open('Error. Cliente duplicado', 'Cerrar', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
      });
    
  
    }

    onClose() {
        this.dialogRef.close();
    }
}
``