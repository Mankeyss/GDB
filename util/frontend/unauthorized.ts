export default async function handleUnauthorized(
  res: { status: number },
  window: Window,
  redirect?: string
) {
  if (res.status !== 401) return;
  if (!redirect) {
    window.location.href = "/login";
  } else {
    window.location.href = "/login?redirect=" + encodeURIComponent(redirect);
  }
}
