() => {
  const sections = [...document.querySelectorAll('#print-section > .section')];
  return {
    lawVisible: /Ν\s*2717\/1999/u.test(document.querySelector('main')?.innerText ?? ''),
    articles: sections.map(section => ({
      articleNumber: section.querySelector('table tr:first-child td:nth-child(2)')?.innerText.trim() ?? '',
      sourceText: section.querySelector('pre.formattedText')?.innerText.trim() ?? ''
    }))
  };
}
