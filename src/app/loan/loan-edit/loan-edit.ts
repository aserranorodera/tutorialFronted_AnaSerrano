import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSnackBarModule } from '@angular/material/snack-bar';

import { LoanService } from '../loan.service';
import { Loan } from '../model/loan';
import { ClientService } from '../../clients/clients.service';
import { Client } from '../../clients/model/Clients';
import { GameService } from '../../game/game.services';
import { Game } from '../../game/model/Game';
import { CommonModule } from '@angular/common';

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
    providers: [
        provideNativeDateAdapter(),
        { provide: MAT_DATE_LOCALE, useValue: 'es-ES' }
    ],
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

        this.clientService.getClients().subscribe(clients => {
            this.clients = clients;
        });

        this.gameService.getGames().subscribe(games => {
            this.games = games;
        });
    }

    onSave() {

        const payload = {
            ...this.loan,
            startDate: this.toLocalDate(this.loan.startDate),
            endDate: this.toLocalDate(this.loan.endDate)
        };

        this.loanService.saveLoan(payload).subscribe(
            () => {
                this.dialogRef.close();
            },
            () => {
                this.snackBar.open(
                    'ERROR! El mismo juego no puede estar prestado a dos clientes distintos en un mismo día.',
                    'Cerrar',
                    {
                        duration: 3000,
                        panelClass: ['error-snackbar']
                    }
                );
            }
        );
    }

    private toLocalDate(date: Date | null): string | null {
        if (!date) return null;

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    }

    onClose() {
        this.dialogRef.close();
    }
}