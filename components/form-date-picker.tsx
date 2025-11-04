import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppTheme } from '@/constants/AppTheme';

import { FormPicker } from './form-picker';
import { ThemedText } from './themed-text';

interface FormDatePickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
  minYear?: number;
  maxYear?: number;
}

interface ParsedDate {
  day: string;
  month: string;
  year: string;
}

const MONTH_OPTIONS = [
  { label: 'Januari', value: '01' },
  { label: 'Februari', value: '02' },
  { label: 'Maret', value: '03' },
  { label: 'April', value: '04' },
  { label: 'Mei', value: '05' },
  { label: 'Juni', value: '06' },
  { label: 'Juli', value: '07' },
  { label: 'Agustus', value: '08' },
  { label: 'September', value: '09' },
  { label: 'Oktober', value: '10' },
  { label: 'November', value: '11' },
  { label: 'Desember', value: '12' },
];

const pad = (input: number | string) => input.toString().padStart(2, '0');

const parseDate = (value: string): ParsedDate => {
  if (!value) {
    return { day: '', month: '', year: '' };
  }

  const parts = value.split(/[\/\-]/);
  if (parts.length >= 3) {
    const [day, month, year] = parts;
    return {
      day: pad(Number(day)),
      month: pad(Number(month)),
      year: year.trim(),
    };
  }

  return { day: '', month: '', year: '' };
};

const getDaysInMonth = (year: number, month: number) => {
  return new Date(year, month, 0).getDate();
};

const buildDateString = (day: string, month: string, year: string) => {
  if (!day || !month || !year) {
    return '';
  }

  return `${pad(Number(day))}/${pad(Number(month))}/${year}`;
};

export function FormDatePicker({
  label,
  value,
  onChange,
  required = false,
  error,
  minYear,
  maxYear,
}: FormDatePickerProps) {
  const currentYear = new Date().getFullYear();
  const effectiveMaxYear = maxYear ?? currentYear + 5;
  const effectiveMinYear = minYear ?? effectiveMaxYear - 100;

  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  useEffect(() => {
    const parsed = parseDate(value);
    setDay(parsed.day);
    setMonth(parsed.month);
    setYear(parsed.year);
  }, [value]);

  const yearOptions = useMemo(() => {
    const years: { label: string; value: string }[] = [];
    for (let yr = effectiveMaxYear; yr >= effectiveMinYear; yr -= 1) {
      years.push({ label: `${yr}`, value: `${yr}` });
    }
    return years;
  }, [effectiveMaxYear, effectiveMinYear]);

  const numericMonth = month ? Number(month) : 1;
  const numericYear = year ? Number(year) : currentYear;
  const daysInMonth = useMemo(
    () => getDaysInMonth(numericYear, numericMonth),
    [numericMonth, numericYear]
  );

  const dayOptions = useMemo(() => {
    return Array.from({ length: daysInMonth }, (_, index) => {
      const valueString = pad(index + 1);
      return { label: valueString, value: valueString };
    });
  }, [daysInMonth]);

  const handleDateChange = (nextDay: string, nextMonth: string, nextYear: string) => {
    setDay(nextDay);
    setMonth(nextMonth);
    setYear(nextYear);

    if (nextDay && nextMonth && nextYear) {
      const maxDay = getDaysInMonth(Number(nextYear), Number(nextMonth));
      const normalizedDay = Math.min(Number(nextDay), maxDay);
      const finalDay = pad(normalizedDay);

      if (finalDay !== nextDay) {
        setDay(finalDay);
      }

      onChange(buildDateString(finalDay, nextMonth, nextYear));
    }
  };

  useEffect(() => {
    if (!day || !month || !year) {
      return;
    }

    const maxDay = getDaysInMonth(Number(year), Number(month));
    const numericDay = Number(day);

    if (numericDay > maxDay) {
      const finalDay = pad(maxDay);
      setDay(finalDay);
      onChange(buildDateString(finalDay, month, year));
    }
  }, [day, month, year, onChange]);

  return (
    <View style={styles.container}>
      <ThemedText style={styles.label}>
        {label}
        {required && <ThemedText style={styles.required}> *</ThemedText>}
      </ThemedText>

      <View style={styles.row}>
        <View style={[styles.column, styles.columnSpacing]}>
          <FormPicker
            label="Hari"
            value={day}
            options={dayOptions}
            onValueChange={(selectedDay) => handleDateChange(selectedDay, month, year)}
            placeholder="Hari"
          />
        </View>
        <View style={[styles.column, styles.columnSpacing]}>
          <FormPicker
            label="Bulan"
            value={month}
            options={MONTH_OPTIONS}
            onValueChange={(selectedMonth) => handleDateChange(day, selectedMonth, year)}
            placeholder="Bulan"
          />
        </View>
        <View style={styles.column}>
          <FormPicker
            label="Tahun"
            value={year}
            options={yearOptions}
            onValueChange={(selectedYear) => handleDateChange(day, month, selectedYear)}
            placeholder="Tahun"
          />
        </View>
      </View>

      {error && <ThemedText style={styles.errorText}>{error}</ThemedText>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: AppTheme.spacing.lg,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: AppTheme.colors.textPrimary,
    marginBottom: AppTheme.spacing.sm,
  },
  required: {
    color: AppTheme.colors.error,
  },
  row: {
    flexDirection: 'row',
  },
  column: {
    flex: 1,
  },
  columnSpacing: {
    marginRight: AppTheme.spacing.md,
  },
  errorText: {
    color: AppTheme.colors.error,
    fontSize: 14,
    marginTop: AppTheme.spacing.xs,
    fontWeight: '500',
  },
});
