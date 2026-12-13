import { fileURLToPath } from 'node:url'

import { nodeResolve } from '@rollup/plugin-node-resolve'
import esbuild from 'rollup-plugin-esbuild'

const external = (id) => id === 'markdown-it' || id === '@mdit/plugin-attrs'

export default {
  input: 'src/index.ts',
  external,
  plugins: [
    nodeResolve({
      extensions: ['.mjs', '.js', '.json', '.ts'],
      preferBuiltins: false,
    }),
    esbuild({
      include: /\.ts$/,
      target: 'es2022',
      tsconfig: fileURLToPath(new URL('./tsconfig.build.json', import.meta.url)),
      legalComments: 'none',
    }),
  ],
  output: [
    {
      file: 'dist/index.mjs',
      format: 'es',
      sourcemap: true,
    },
    {
      file: 'dist/index.cjs',
      format: 'cjs',
      exports: 'named',
      interop: 'auto',
      sourcemap: true,
    },
  ],
}
