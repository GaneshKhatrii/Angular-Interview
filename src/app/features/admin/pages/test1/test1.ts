import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChild,
  ViewChild,
} from '@angular/core';
import { Test2 } from '../test2/test2';
import { FormsModule } from '@angular/forms';
import { Common } from '../../../../core/services/common/common';
import { from, Observable, of, interval, map } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-test1',
  imports: [Test2, FormsModule, AsyncPipe],
  templateUrl: './test1.html',
  styleUrl: './test1.scss',
})
export class Test1 {
  isActive = true;
}
