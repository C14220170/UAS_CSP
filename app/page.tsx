import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const cookieStore = await cookies();
  const userSession = cookieStore.get("user-session");
  
  if (userSession) {
    redirect("/dashboard");
  } else {
    redirect("/login");
  }
}
