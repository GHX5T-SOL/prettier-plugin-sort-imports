import prettier from 'prettier';
import { expect, test } from 'vitest';

import plugin from '../../src';

test('does not interpolate dollar sequences when reinserting svelte scripts', async () => {
    const source = `<script>
import z from 'z';
import a from 'a';
const symbol = '$';
</script>

<div />
`;

    const output = await prettier.format(source, {
        parser: 'svelte',
        filepath: 'Component.svelte',
        plugins: ['prettier-plugin-svelte', plugin],
        importOrder: ['^[./]'],
        importOrderSeparation: true,
        singleQuote: true,
    });

    expect(output.match(/<\/script>/g)).toHaveLength(1);
    expect(output).toContain("const symbol = '$';");
});
