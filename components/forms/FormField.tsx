import React from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { Input } from '../ui/Input';
import { Select, SelectOption } from '../ui/Select';
import { DateTimePickerComponent } from '../shared/DateTimePicker';

type FieldType = 'text' | 'select' | 'date' | 'time' | 'textarea';

interface BaseFormFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
  type?: FieldType;
  rules?: any;
  disabled?: boolean;
}

interface TextFormFieldProps<T extends FieldValues> extends BaseFormFieldProps<T> {
  type?: 'text' | 'textarea';
  leftIcon?: string;
  rightIcon?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  multiline?: boolean;
}

interface SelectFormFieldProps<T extends FieldValues> extends BaseFormFieldProps<T> {
  type: 'select';
  options: SelectOption[];
}

interface DateTimeFormFieldProps<T extends FieldValues> extends BaseFormFieldProps<T> {
  type: 'date' | 'time';
  minimumDate?: Date;
  maximumDate?: Date;
}

type FormFieldProps<T extends FieldValues> =
  | TextFormFieldProps<T>
  | SelectFormFieldProps<T>
  | DateTimeFormFieldProps<T>;

export function FormField<T extends FieldValues>(props: FormFieldProps<T>) {
  const { control, name, label, type = 'text', rules, disabled } = props;

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => {
        // Text input
        if (type === 'text' || type === 'textarea') {
          const textProps = props as TextFormFieldProps<T>;
          return (
            <Input
              label={label}
              value={value?.toString() || ''}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder={textProps.placeholder}
              error={error?.message}
              disabled={disabled}
              leftIcon={textProps.leftIcon as any}
              rightIcon={textProps.rightIcon as any}
              secureTextEntry={textProps.secureTextEntry}
              keyboardType={textProps.keyboardType}
              multiline={textProps.multiline || type === 'textarea'}
              numberOfLines={type === 'textarea' ? 4 : 1}
            />
          );
        }

        // Select input
        if (type === 'select') {
          const selectProps = props as SelectFormFieldProps<T>;
          return (
            <Select
              label={label}
              value={value}
              onChange={onChange}
              options={selectProps.options}
              placeholder={selectProps.placeholder}
              error={error?.message}
              disabled={disabled}
            />
          );
        }

        // Date/Time picker
        if (type === 'date' || type === 'time') {
          const dateProps = props as DateTimeFormFieldProps<T>;
          return (
            <DateTimePickerComponent
              label={label}
              value={value || new Date()}
              onChange={onChange}
              mode={type}
              error={error?.message}
              minimumDate={dateProps.minimumDate}
              maximumDate={dateProps.maximumDate}
            />
          );
        }

        return null;
      }}
    />
  );
}
