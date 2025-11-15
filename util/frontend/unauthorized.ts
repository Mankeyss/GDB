export default async function handleUnauthorized(
  res: { status: number },
  window: Window
) {
  if (res.status !== 401) return;
  window.location.href = "/login";
}
