"use server";
import { catchAsync,  config,  retrieve } from "@utils/server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { signInSchema } from "./validations";

export const signIn = catchAsync(async (_, formData) => {
  const formValues = Object.fromEntries(formData.entries());
  const parse = signInSchema.safeParse(formValues);
  if (!parse.success) {
    return {
      errors: parse.error.flatten().fieldErrors,
    };
  }
  const data = parse.data;
  
  const response = await retrieve(`${config.API_URL}/v1/auth/sign-in`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  });
  const json = await response.json();
  if (!response.ok) {
    return {
      error: json.message,
    };
  }
  const result = json.data as {
    session: string;
  };
  const cookie = await cookies();
  cookie.set("session", result.session, {
    path: "/",
    httpOnly: true,
    // maxAge:60
  });


  revalidatePath("/", "layout");
  redirect("/");
});
