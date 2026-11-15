import { NextResponse } from 'next/server';

type Asset = { name?: string; browser_download_url?: string };

// Redirects to the latest GitHub release asset (arm64-v8a .apk, or the Windows installer),
// falling back to the release page when nothing matches.
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ owner: string; repo: string }> }
) {
  const { owner, repo } = await params;
  const releasePage = `https://github.com/${owner}/${repo}/releases/latest`;

  try {
    const res = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/releases/latest`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        // Cache for an hour to stay well under GitHub's unauthenticated rate limit
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return NextResponse.redirect(releasePage);

    const data: { assets?: Asset[] } = await res.json();
    const assets = data.assets ?? [];
    const named = (test: (name: string) => boolean) =>
      assets.find((a) => a.name !== undefined && test(a.name));
    // Android: prefer arm64-v8a for split-per-abi builds (covers most modern phones).
    // Windows: prefer the installer over the portable zip. Never pick checksum files.
    const asset =
      named((n) => n.endsWith('.apk') && n.includes('arm64-v8a')) ??
      named((n) => n.endsWith('.apk')) ??
      named((n) => n.endsWith('-setup.exe')) ??
      named((n) => n.endsWith('.exe')) ??
      named((n) => n.endsWith('.zip'));

    return NextResponse.redirect(asset?.browser_download_url ?? releasePage);
  } catch {
    return NextResponse.redirect(releasePage);
  }
}
