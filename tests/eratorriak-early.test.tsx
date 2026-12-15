import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { ReferenceTables } from '@/components/shell/eratorriak/ReferenceTables';
import { REFERENCE_TABLES } from '@/content/eratorriak/reference-tables';
import { MigrationMap } from '@/components/shell/MigrationMap';
import { MIGRATIONS } from '@/content/migrations';

it('opens on topic 1 tables, with separate topics and the shared layer trees still accessible', () => {
  const html = renderToStaticMarkup(<MigrationMap layers={null} />);
  expect(html).toContain('Ernetze orriak');
  for (const topic of MIGRATIONS.filter((item) => item.week <= 6)) {
    expect(html).toContain(`<b>${topic.week}</b>${topic.short}`);
  }
  expect(html).toContain('id="a1-laburrak"');
  for (const tab of ['Taulak', 'Bisualak', 'Eskemak']) expect(html).toContain(`>${tab}</button>`);
});

it.each([1, 2, 3, 4, 5, 6])('renders topic %i independently and hides each answer in Proba modua', (scope) => {
  const study = renderToStaticMarkup(<ReferenceTables scope={scope} quiz={false} />);
  const quiz = renderToStaticMarkup(<ReferenceTables scope={scope} quiz />);
  const tables = REFERENCE_TABLES.filter((table) => table.topic === scope);
  const visible = tables.flatMap((table) => table.rows.filter((row) => row.level <= 2));
  expect(visible.length).toBeGreaterThan(0);
  expect(study).toContain(`id="a${scope}-laburrak"`);
  expect(study.match(/<tbody>/g)).toHaveLength(tables.length);
  for (const table of tables) expect(study).toContain(`id="reference-${table.id}"`);
  expect(study).not.toContain('aria-expanded="false"');
  expect(quiz.match(/aria-expanded="false"/g)).toHaveLength(visible.length);
  expect(quiz.match(/id="reference-answer-[^"]+" hidden/g)).toHaveLength(visible.length);
});
