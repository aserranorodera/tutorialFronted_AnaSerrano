import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { LoanService } from '../loan.service';
import { Loan } from '../model/loan';
import { ClientService } from '../../clients/clients.service';
import { Client } from '../../clients/model/Clients';
import { GameService } from '../../game/game.services';
import { Game } from '../../game/model/Game';
import { CommonModule, formatDate } from '@angular/common';


@Component({
    selector: 'app-loan-edit',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatSelectModule,
        MatInputModule,
        MatDatepickerModule,     
        MatNativeDateModule,
        MatButtonModule,
        MatSnackBarModule
    ],
    
    providers: [ provideNativeDateAdapter()],

    templateUrl: './loan-edit.html',
    styleUrl: './loan-edit.scss',
})

export class LoanEdit implements OnInit {

    loan: Loan;
    clients: Client[] = [];
    games: Game[] = [];

    constructor(
        public dialogRef: MatDialogRef<LoanEdit>,
        @Inject(MAT_DIALOG_DATA) public data: any,
        private clientService: ClientService,
        private gameService: GameService,
        private loanService: LoanService,
        private snackBar: MatSnackBar
    ) {}


    
    ngOnInit(): void {
        this.loan = this.data.loan
            ? Object.assign({}, this.data.loan)
            : new Loan();

        this.clientService.getClients().subscribe(data => {
            console.log('CLIENTES RECIBIDOS:', data); 
            this.clients = data;
        });
        
        this.gameService.getGames().subscribe(data => {
                console.log('JUEGOS RECIBIDOS:', data);  
                this.games = data;
            });
    }

    onSave() {
        const payload = {
            ...this.loan,
            startDate: this.toLocalDate(this.loan.startDate),
            endDate: this.toLocalDate(this.loan.endDate)
    };

    
    this.loanService.saveLoan(payload).subscribe({
    next: () => {
        this.dialogRef.close();
    },

    error: (err) => {
        const message = err?.error?.message || 'ERROR! No se ha podido guardar el préstamo.';
        
        this.snackBar.open(message, 'Cerrar', {
            duration: 3000,
            panelClass: ['error-snackbar'],
            });
        }
        });
    }

    private toLocalDate(date: Date | null): string | null {
     return date ? date.toISOString().split('T')[0] : null;
    }


    onClose() {
        this.dialogRef.close();
    }
}