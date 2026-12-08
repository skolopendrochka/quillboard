export type FieldErrors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(input: { email?: string; password?: string }): FieldErrors {
  const errors: FieldErrors = {};
  if (!input.email?.trim() || !EMAIL.test(input.email.trim())) {
    errors.email = "Укажите почту в формате name@domain.ru";
  }
  if (!input.password) {
    errors.password = "Введите пароль";
  }
  return errors;
}

export function validateRegistration(input: {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = "Имя должно быть не короче 2 символов";
  }
  if (!input.email?.trim() || !EMAIL.test(input.email.trim())) {
    errors.email = "Укажите почту в формате name@domain.ru";
  }
  if (!input.password || input.password.length < 8 || !/[A-Za-zА-Яа-яЁё]/.test(input.password) || !/\d/.test(input.password)) {
    errors.password = "Пароль: от 8 символов, хотя бы одна буква и одна цифра";
  }
  if (input.password !== input.confirm) {
    errors.confirm = "Пароли не совпадают";
  }
  return errors;
}

export function validateTemplate(input: {
  title?: string;
  technique?: string;
  body?: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  const title = input.title?.trim() ?? "";
  if (title.length < 3 || title.length > 80) {
    errors.title = "Название: от 3 до 80 символов";
  }
  if (!input.technique) {
    errors.technique = "Выберите приём";
  }
  const body = input.body ?? "";
  if (body.trim().length < 12) {
    errors.body = "Текст шаблона должен быть не короче 12 символов";
  } else if (!/\{\{[^{}\n]+\}\}/.test(body)) {
    errors.body = "Добавьте хотя бы одну переменную в двойных скобках, например {{topic}}";
  }
  return errors;
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
