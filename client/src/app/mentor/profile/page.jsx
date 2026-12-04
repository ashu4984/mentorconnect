import { redirect } from "next/navigation";

export default function MentorProfilePage() {
  // We've consolidated profile editing into the unified /settings and /profile pages
  // using the new SereneMentor aesthetic to avoid duplicate code and layouts.
  redirect("/profile");
}
