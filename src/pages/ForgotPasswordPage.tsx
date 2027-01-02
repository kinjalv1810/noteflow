import { Link } from "react-router";
import Button from "../components/common/Button";
import AuthLayout from "../layouts/AuthLayout";
import { useState } from "react";
import Input from "../components/common/Input";
import { validateEmail } from "../utils/validation";

type FormErrors = { email?: string };

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSent, setIsSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors: FormErrors = {
      email: validateEmail(email),
    };
    setErrors(newErrors);
if (Object.values(newErrors).some(Boolean)) return;
setIsSent(true);
  }

  return (
    <AuthLayout
      title="Reset password"
      subtitle="We will email you a reset link."
    >
      {isSent ? (
        <div className="p-3 rounded-[10px] bg-[#E7F5EE] text-[#1F7A53] font-normal text-[14px] leading-5">
          If an account exists for that email, a reset link is on its way.
        </div>
      ) : (
        <form
          className="flex flex-col gap-3"
          onSubmit={handleSubmit}
          noValidate
        >
          <Input
            type="email"
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
          <Button className="w-full" variant="primary" type="submit" >
            Send reset link
          </Button>
        </form>
      )}
      <Link
        to="/login"
        className="text-[14px] leading-5 text-muted hover:text-primary"
      >
        Back to log in
      </Link>
    </AuthLayout>
  );
};

export default ForgotPasswordPage;
