import { bio, coverName, email, profiles, resume } from "../data";
export const dynamic = "force-static";
export function GET() {
  const [given, family] = coverName.split(" ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:" + family + ";" + given + ";;;",
    "FN:" + coverName,
    "TITLE:" + bio.title,
    "EMAIL;TYPE=INTERNET:" + email,
    "URL:" + resume.portfolio,
    "URL;TYPE=GitHub:" + profiles.GitHub,
    "URL;TYPE=LinkedIn:" + profiles.LinkedIn,
    "LABEL:" + bio.location.replaceAll(",", "\\,"),
    "END:VCARD",
    "",
  ];
  return new Response(lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="gaurav-chauhan.vcf"',
    },
  });
}
