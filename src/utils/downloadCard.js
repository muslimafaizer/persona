import { toPng } from 'html-to-image';

/**
 * Exports a dedicated result-card DOM element to a high-DPI PNG image
 * named PERSONA-[PERSONALITY-CODE]-Result.png.
 *
 * Ensures web fonts / images settle before capture and falls back cleanly
 * with `skipFonts: true` if remote stylesheet rules restrict CORS access.
 */
export async function downloadResultCard(element, personalityCode) {
  if (!element) {
    throw new Error('Result card element is not ready for export.');
  }

  const safeCode = (personalityCode || 'PROFILE').replace(/[^A-Za-z0-9-_]/g, '');
  const filename = `PERSONA-${safeCode}-Result.png`;

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback system fonts if font readiness check fails
    }
  }

  // Allow one animation frame for layout settlement
  await new Promise((resolve) => requestAnimationFrame(() => resolve()));

  const baseOptions = {
    pixelRatio: 2,
    cacheBust: true,
    backgroundColor: '#09090F',
    width: element.offsetWidth,
    height: element.offsetHeight,
    style: {
      margin: '0',
      transform: 'none',
    },
  };

  let dataUrl;
  try {
    dataUrl = await toPng(element, baseOptions);
  } catch {
    // Graceful fallback when external Google Font CSS cannot be serialized
    dataUrl = await toPng(element, {
      ...baseOptions,
      skipFonts: true,
    });
  }

  if (!dataUrl || !dataUrl.startsWith('data:image/png')) {
    throw new Error('Generated PNG output was invalid.');
  }

  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return filename;
}
