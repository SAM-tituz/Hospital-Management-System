"use client";
import { useForm } from "react-hook-form";

import {
  DataForm,
  DataFormContainer,
  DataFormError,
  DataFormField,
  DataFormSubmission,
} from "@ui/components/registry/data-form";
import { useDataFormState } from "@ui/hooks/use-data-form-state";
import { signIn } from "../_lib/actions";
import type { SignInSchema } from "../_lib/validations";

export function SignInForm() {
  const form = useForm<SignInSchema>({
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const [state, action] = useDataFormState(signIn);
  return (
    <DataFormContainer type="card" containerClassName="border-none shadow-none w-full" className="p-0">
      <DataForm form={form} state={state} action={action}>
        <DataFormField type="text" name="email" label="Email" placeholder="johndoe@yourcompany.com" />
        <DataFormField type="password" name="password" label="Password" placeholder="password" />
        <DataFormError />
        <DataFormSubmission
          loadingLabel="Signing in..."
          submissionLabel="Sign In"
          hideCancel={true}
          className="p-0 mt-5"
          submissionClassName="w-full"
        />
      </DataForm>
    </DataFormContainer>
  );
}
