import { projects, origin } from "./data";
export default function sitemap() {
  return ["/", ...projects.map((p) => "/work/" + p.slug)].map((path) => ({
    url: origin + path,
  }));
}
export const dynamic = "force-static";
