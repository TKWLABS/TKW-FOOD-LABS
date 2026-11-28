export async function fetchDevVaultHtml(): Promise<string> {
  const res = await fetch('/tkw-developer-vault.html', { credentials: 'same-origin' });
  if (!res.ok) {
    throw new Error(`Failed to load developer vault (${res.status})`);
  }
  const html = await res.text();
  if (!html.includes('TKW GOURMET FOOD LABS')) {
    throw new Error('Preview auth intercepted HTML download');
  }
  return html;
}

export async function downloadDevVaultHtml(): Promise<void> {
  const html = await fetchDevVaultHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'tkw-developer-vault.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function copyDevVaultHtml(): Promise<void> {
  const html = await fetchDevVaultHtml();
  await navigator.clipboard.writeText(html);
}
