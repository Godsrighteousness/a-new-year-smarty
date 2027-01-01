/* ==========================================================================
   Journal PDF Export Utility (Zero External Dependencies)
   Builds a clean editorial warm-ivory print document and triggers browser
   Save-as-PDF printing without exposing private data to third parties.
   ========================================================================== */

import type { JournalEntry, JournalTab } from '../types/sanctuary';

const KIND_LABELS: Record<JournalTab, string> = {
  diary: 'Daily Journal',
  gratitude: 'Gratitude Journal',
  prayer: 'Prayer Journal',
  'answered-prayers': 'Answered Prayers',
  'sermon-reflections': 'Sermon Reflections',
};

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderInlineMarkdownEscaped(line: string): string {
  // Always escape raw HTML first so user input can never inject tags/scripts.
  let safe = escapeHtml(line);
  // Bold (**text**) then italic (*text*)
  safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  safe = safe.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  return safe;
}

function renderJournalMarkdownToHtml(content: string): string {
  const source = content || '(Empty entry)';
  const lines = source.split(/\r?\n/);
  const parts: string[] = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      parts.push('</ul>');
      inList = false;
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (/^[•-]\s+/.test(trimmed)) {
      if (!inList) {
        parts.push('<ul class="md-list">');
        inList = true;
      }
      parts.push(`<li>${renderInlineMarkdownEscaped(trimmed.replace(/^[•-]\s+/, ''))}</li>`);
      continue;
    }

    closeList();

    if (/^>\s?/.test(trimmed)) {
      parts.push(`<blockquote class="md-quote">${renderInlineMarkdownEscaped(trimmed.replace(/^>\s?/, ''))}</blockquote>`);
      continue;
    }

    if (!trimmed) {
      parts.push('<div class="md-spacer"></div>');
      continue;
    }

    parts.push(`<p class="md-p">${renderInlineMarkdownEscaped(rawLine)}</p>`);
  }

  closeList();
  return parts.join('\n');
}

export function exportJournalsToPdf(
  entries: readonly JournalEntry[],
  documentTitle: string,
  subtitle: string,
): { ok: true } | { ok: false; error: string } {
  if (entries.length === 0) {
    return { ok: false, error: 'There are no journal entries matching this selection to export.' };
  }

  const popup = window.open('', '_blank', 'width=860,height=920');
  if (!popup) {
    return {
      ok: false,
      error: 'Please allow pop-ups in your browser to open the PDF print view.',
    };
  }

  const cardsHtml = entries
    .map((entry) => {
      const tagsHtml =
        entry.tags.length > 0
          ? `<div class="tags">${entry.tags.map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join('')}</div>`
          : '';
      const scriptureHtml = entry.scriptureRef?.trim()
        ? `<p class="scripture">Scripture: ${escapeHtml(entry.scriptureRef.trim())}</p>`
        : '';
      const favMark = entry.isFavorite ? ' · ★ Favourite' : '';

      return `
        <article class="entry">
          <p class="meta">${escapeHtml(KIND_LABELS[entry.kind])} · ${escapeHtml(entry.dateIso)} · ${escapeHtml(entry.mood || 'Reflective')}${favMark}</p>
          <h2>${escapeHtml(entry.title)}</h2>
          ${scriptureHtml}
          <div class="body">${renderJournalMarkdownToHtml(entry.content)}</div>
          ${tagsHtml}
        </article>
      `;
    })
    .join('\n');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(documentTitle)}</title>
  <style>
    @page { margin: 18mm 16mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 28px 34px;
      background: #F6F0E6;
      color: #26211B;
      font-family: Georgia, 'Times New Roman', serif;
      line-height: 1.65;
    }
    header {
      border-bottom: 1.5px solid #D6BC83;
      padding-bottom: 14px;
      margin-bottom: 24px;
    }
    .eyebrow {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 10px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: #74551B;
      margin: 0 0 6px;
    }
    h1 {
      margin: 0 0 4px;
      font-size: 28px;
      font-weight: 500;
      color: #1F1A15;
    }
    .sub {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 12px;
      color: #585046;
      margin: 0;
    }
    .entry {
      break-inside: avoid;
      margin-bottom: 24px;
      padding: 18px 20px;
      border: 1px solid rgba(116, 85, 27, 0.24);
      border-radius: 10px;
      background: #FBF7F1;
    }
    .meta {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 10px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #844C5C;
      margin: 0 0 4px;
    }
    h2 {
      margin: 0 0 8px;
      font-size: 20px;
      font-weight: 600;
      color: #26211B;
    }
    .scripture {
      font-style: italic;
      color: #263D34;
      font-size: 13px;
      margin: 0 0 10px;
    }
    .body {
      font-size: 14px;
      line-height: 1.72;
      color: #2A241E;
    }
    .md-p {
      margin: 0 0 6px;
    }
    .md-spacer {
      height: 10px;
    }
    .md-quote {
      margin: 8px 0;
      padding: 6px 12px;
      border-left: 2.5px solid #9B6473;
      background: rgba(185, 129, 143, 0.08);
      font-style: italic;
      color: #3D2E33;
    }
    .md-list {
      margin: 6px 0 8px 20px;
      padding: 0;
    }
    .md-list li {
      margin-bottom: 3px;
    }
    .tags {
      margin-top: 12px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .tag {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 10px;
      color: #74551B;
      background: rgba(214, 188, 131, 0.18);
      padding: 2px 8px;
      border-radius: 999px;
    }
    .print-bar {
      font-family: system-ui, -apple-system, sans-serif;
      margin-bottom: 20px;
      display: flex;
      justify-content: flex-end;
      gap: 8px;
    }
    .print-bar button {
      border: 1px solid #74551B;
      background: #263D34;
      color: #F1EAE0;
      padding: 8px 16px;
      border-radius: 999px;
      font-size: 12px;
      cursor: pointer;
    }
    @media print {
      body { background: #ffffff; padding: 0; }
      .print-bar { display: none; }
      .entry { background: #ffffff; border-color: #d6bc83; }
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <button type="button" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <header>
    <p class="eyebrow">A New Year, Smarty · Private Journals</p>
    <h1>${escapeHtml(documentTitle)}</h1>
    <p class="sub">${escapeHtml(subtitle)} · ${entries.length} ${entries.length === 1 ? 'entry' : 'entries'}</p>
  </header>
  ${cardsHtml}
  <script>
    window.addEventListener('load', function () {
      setTimeout(function () { window.print(); }, 280);
    });
  </script>
</body>
</html>`;

  popup.document.open();
  popup.document.write(html);
  popup.document.close();
  return { ok: true };
}
