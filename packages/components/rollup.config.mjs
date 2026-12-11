import { fileURLToPath } from 'node:url'

import { nodeResolve } from '@rollup/plugin-node-resolve'
import esbuild from 'rollup-plugin-esbuild'
import vue from 'unplugin-vue/rollup'

const external = (id) =>
  id === 'vue' ||
  id.startsWith('vue/') ||
  id === 'reka-ui' ||
  id === 'class-variance-authority' ||
  id === 'clsx' ||
  id === 'tailwind-merge'

export default {
  input: 'src/index.ts',
  external,
  plugins: [
    nodeResolve({
      extensions: ['.mjs', '.js', '.json', '.ts', '.vue'],
      preferBuiltins: false,
    }),
    vue({
      include: [/\.vue$/],
    }),
    esbuild({
      include: /\.(ts|vue)$/,
      loaders: { '.vue': 'ts' },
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
