import Logo from "../components/common/logo/Logo";

type Props = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

function AuthLayout({ title, subtitle, children }: Props) {
  return (
    <div className="h-full w-full p-6 flex flex-col items-center justify-center">
      <div className="p-8 bg-white border-border border rounded-2xl w-100 flex flex-col  gap-5">
        <div className="px-1">
          <Logo />
        </div>
        <div className="">
          <h2 className="text-text text-[20px] leading-7 font-semibold">
            {title}
          </h2>
          <p className="text-[14px] leading-5 text-muted">{subtitle}</p>
        </div>
        {children}
      </div>
    </div>
  );
}

export default AuthLayout;
