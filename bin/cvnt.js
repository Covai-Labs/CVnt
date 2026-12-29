#!/usr/bin/env node
import { cli } from '../dist/index.js'

// Sade drops a standalone dash. Keep the stdout marker attached to its flag.
const argv = process.argv.slice()
if (argv[2] === 'text') {
  for (let i = 3; i < argv.length; i++) {
    if (['-o', '--output'].includes(argv[i]) && argv[i + 1] === '-') {
      argv.splice(i, 2, '--output=-')
    }
  }
}
cli.parse(argv)
