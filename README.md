# file-size-format

Human-readable file sizes (binary KiB/MiB or decimal kB/MB), parsing
size text back to bytes, and download/upload time estimates.
No network, no dependencies.

```js
import { formatBytes, parseSize, transferSeconds, formatDuration } from 'file-size-format';
formatBytes(1536);              // '1.5 KiB'
formatBytes(1500, { binary: false }); // '1.5 kB'
parseSize('1.5 GB');            // 1500000000
formatDuration(transferSeconds(parseSize('700 MB'), 100)); // about '56 秒'
```

## Test

```bash
npm test
```

## License

MIT
