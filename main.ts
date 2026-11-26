// Choking Hazard CLI
// Prints a one-line human warning, optionally in uppercase.

const LINE = 'Warning: human. Operates on 90% caffeine and confidence. Keep away from deadlines, group chats, and assemble-yourself furniture.';

function renderLine(shout) {
  if (shout) {
    return LINE.toUpperCase();
  }

  return LINE;
}

function usage() {
  return [
    'Usage: node main.ts [--shout] [--help]',
    '',
    'Options:',
    '  --shout  Print the warning in uppercase.',
    '  --help   Show this help message.',
  ].join('\n');
}

function parseFlags(argv = process.argv.slice(2)) {
  const flags = new Set();
  let optionsEnded = false;

  for (const arg of argv) {
    if (!optionsEnded && arg === '--') {
      optionsEnded = true;
    } else if (!optionsEnded && (arg === '--shout' || arg === '--help')) {
      flags.add(arg);
    } else if (!optionsEnded && arg.startsWith('-')) {
      return { flags, error: `Unknown option: ${arg}` };
    }
  }

  return { flags, error: null };
}

const parsed = parseFlags();

function hasFlag(name) {
  return parsed.flags.has(name);
}

function main() {
  if (parsed.error) {
    console.error(parsed.error);
    console.error(usage());
    process.exit(2);
  }

  if (hasFlag('--help')) {
    console.error(usage());
    process.exit(0);
  }

  console.log(renderLine(hasFlag('--shout')));
}

main();
