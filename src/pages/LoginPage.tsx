import { useState } from "react";
import { useNavigate, Link } from "react-router";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import AuthLayout from "../layouts/AuthLayout";
import { validateEmail, validatePassword } from "../utils/validation";

type FormErrors = { email?: string; password?: string };

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors: FormErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };

    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;
    navigate("/dashboard", { replace: true });
  }

  return (
    <AuthLayout title="Welcome Back" subtitle="Log in to your notes.">
      <form className="flex flex-col gap-3" onSubmit={handleSubmit} noValidate>
        <Input
          type="email"
          label="Email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <Input
          type="password"
          label="Password"
          placeholder="Your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <Button className="w-full" variant="primary" type="submit">
          Log in
        </Button>
      </form>
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/forgot-password"
          className="text-[14px] leading-5 text-muted hover:text-primary"
        >
          Forgot Password?
        </Link>
        <Link
          to="/signup"
          className="text-[14px] leading-5 text-muted hover:text-primary"
        >
          Create Account
        </Link>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;
