export async function GET() {
  return new Response("Healthcheck successful", {
    status: 200,
  });
}
