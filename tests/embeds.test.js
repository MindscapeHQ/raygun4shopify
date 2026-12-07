import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { Liquid } from 'liquidjs';
import { parseFragment } from 'parse5';

const liquid = new Liquid();
const templates = [
  'crash-reporting/extensions/raygun-crash-reporting/blocks/raygun-cr.liquid',
  'crash-reporting/extensions-beta/raygun-crash-reporting/blocks/raygun-cr.liquid',
  'real-user-monitoring/extensions/raygun-rum/blocks/raygun-rum.liquid',
];

// Removing JSON encoding breaks quotes/backslashes; JSON alone still permits
// HTML's script terminator. Exercise both sources so neither branch is missed.
for (const template of templates) {
  const source = await readFile(new URL(`../${template}`, import.meta.url), 'utf8');
  const markup = source.split('{% schema %}')[0];

  for (const keySource of ['override', 'metafield']) {
    for (const [name, key] of [
      ['normal key', 'raygun-test-key-123'],
      ['quotes and backslashes', "key'\"\\\nline"],
      ['JavaScript injection', "'); globalThis.injected = true; //"],
      ['HTML script breakout', '</ScRiPt><script>globalThis.injected = true</script><script>'],
    ]) {
      test(`${template}: ${keySource} preserves ${name} as data`, async () => {
        const html = await liquid.parseAndRender(markup, {
          block: { settings: {
            'raygun-api-key': keySource === 'override' ? key : '',
            'ignore-third-party-errors': true,
          } },
          shop: { metafields: { raygun: {
            apikey: keySource === 'metafield' ? key : 'different-fallback-key',
          } } },
          request: { design_mode: false },
        });

        // Use an HTML parser before executing JS: VM-only tests miss </script>.
        const nodes = parseFragment(html).childNodes.filter(node => node.nodeName !== '#text');
        assert.equal(nodes.length, 1, 'the key must not create extra HTML elements');
        assert.equal(nodes[0].nodeName, 'script');
        const script = nodes[0].childNodes.map(node => node.value).join('');
        const context = {
          injected: false,
          document: {
            createElement: () => ({}),
            getElementsByTagName: () => [{ parentNode: { insertBefore() {} } }],
          },
        };
        context.window = context;
        runInNewContext(script, context, { timeout: 1000 });

        assert.equal(context.injected, false);
        const keys = Array.from(context.rg4js.o)
          .filter(args => args[0] === 'apiKey')
          .map(args => args[1]);
        assert.deepEqual(keys, [key]);
      });
    }
  }
}
