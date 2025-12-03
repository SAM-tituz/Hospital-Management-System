import { SignInForm } from "./_components/sign-in-form";

export default function Page() {
  return (
    <div className="max-w-3xl sm:min-w-96 sm:mx-auto flex flex-col items-center justify-center">
      <h2 className="mt-5 font-semibold text-2xl mb-10 text-center">sign in page</h2>
      <SignInForm />
    </div>
  );
}
