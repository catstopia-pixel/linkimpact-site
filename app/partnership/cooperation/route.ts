import template from "./template.html?raw";
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const lang = new URL(request.url).searchParams.get("lang") === "en" ? "en" : "ko";
  const html = template.replace('<html lang="ko">', `<html lang="${lang}">`);
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
