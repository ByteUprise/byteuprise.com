import { redirect } from "next/navigation";

// DRAFT rebuild (17 Nov 2026): the old /letsConnect route is superseded by
// /contact. Kept as a redirect so old links don't 404.
// NOTE: the old page embedded a Calendly widget (calendly.com/byteuprise).
// That link is unverified — founder to confirm whether it is still active
// before it is re-added anywhere (see DEV-REPORT).
export default function LetsConnectRedirect() {
  redirect("/contact");
}
