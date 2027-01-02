import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { validateEmail, validatePassword } from "../utils/validation";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import AuthLayout from "../layouts/AuthLayout";

type FormErrors = { fullName?: string; email?: string; password?: string };

const SignupPage = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors: FormErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };
    if (!fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;
    navigate("/dashboard", { replace: true });
  }
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start capturing ideas in a minute."
    >
      <form className="flex flex-col gap-3" onSubmit={handleSubmit} noValidate>
        <Input
          type="text"
          label="Full name"
          placeholder="Alex Morgan"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={errors.fullName}
        />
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
          placeholder="At least 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <Button className="w-full" variant="primary" type="submit">
          Sign up
        </Button>
      </form>
      <Link
        to="/login"
        className="text-[14px] leading-5 text-muted hover:text-primary"
      >
        I already have an account
      </Link>
    </AuthLayout>
  );
};

export default SignupPage;
