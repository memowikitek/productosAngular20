import { importProvidersFrom } from '@angular/core';
/* Angular Material */
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';


export const materialImports = [
  importProvidersFrom(
    CommonModule,
    MatTableModule, 
    MatIconModule, 
    MatTooltipModule, 
    MatFormFieldModule, 
    MatInputModule)
];