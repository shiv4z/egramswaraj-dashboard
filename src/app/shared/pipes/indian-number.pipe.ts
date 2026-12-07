import { Pipe, PipeTransform } from '@angular/core';

const fmt = new Intl.NumberFormat('en-IN');

/** 4652200 → "46,52,200" (Indian digit grouping used across the dashboards). */
@Pipe({ name: 'indianNumber' })
export class IndianNumberPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return value == null ? '' : fmt.format(value);
  }
}
