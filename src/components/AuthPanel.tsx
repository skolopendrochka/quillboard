"use client";

import { hasErrors, validateLogin, validateRegistration, type FieldErrors } from "@/lib/validate";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AuthPanel() {
  const router = useRouter();
  const [loginErrors, setLoginErrors] = useState<FieldErrors>({});
  const [registerErrors, setRegisterErrors] = useState<FieldErrors>({});

  async function submit(mode: "login" | "register", form: HTMLFormElement, setErrors: (errors: FieldErrors) => void) {
    const data = new FormData(form);
    const input = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      password: String(data.get("password") ?? ""),
      confirm: String(data.get("confirm") ?? ""),
    };
    const errors = mode === "login" ? validateLogin(input) : validateRegistration(input);
    setErrors(errors);
    if (hasErrors(errors)) return;
    const response = await fetch("/api/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode, ...input }),
    });
    const payload = (await response.json()) as { errors?: FieldErrors };
    if (!response.ok) {
      setErrors(payload.errors ?? { password: "Не удалось войти" });
      return;
    }
    router.push("/desk");
    router.refresh();
  }

  return (
    <div className="split">
      <form
        className="card stack"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void submit("login", event.currentTarget, setLoginErrors);
        }}
      >
        <h2>Вход</h2>
        <label htmlFor="login-email">Почта</label>
        <input id="login-email" name="email" type="email" autoComplete="username" />
        {loginErrors.email ? <p className="error" role="alert">{loginErrors.email}</p> : null}
        <label htmlFor="login-password">Пароль</label>
        <input id="login-password" name="password" type="password" autoComplete="current-password" />
        {loginErrors.password ? <p className="error" role="alert">{loginErrors.password}</p> : null}
        <button type="submit">Войти</button>
      </form>
      <form
        className="card stack"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void submit("register", event.currentTarget, setRegisterErrors);
        }}
      >
        <h2>Регистрация</h2>
        <label htmlFor="register-name">Имя</label>
        <input id="register-name" name="name" autoComplete="name" />
        {registerErrors.name ? <p className="error" role="alert">{registerErrors.name}</p> : null}
        <label htmlFor="register-email">Почта для регистрации</label>
        <input id="register-email" name="email" type="email" autoComplete="email" />
        {registerErrors.email ? <p className="error" role="alert">{registerErrors.email}</p> : null}
        <label htmlFor="register-password">Пароль</label>
        <input id="register-password" name="password" type="password" autoComplete="new-password" />
        {registerErrors.password ? <p className="error" role="alert">{registerErrors.password}</p> : null}
        <label htmlFor="register-confirm">Пароль ещё раз</label>
        <input id="register-confirm" name="confirm" type="password" autoComplete="new-password" />
        {registerErrors.confirm ? <p className="error" role="alert">{registerErrors.confirm}</p> : null}
        <button type="submit">Создать кабинет</button>
      </form>
    </div>
  );
}
