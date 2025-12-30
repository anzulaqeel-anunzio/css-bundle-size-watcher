# CSS Bundle Size Watcher

Keep your website fast and performance budget in check! This GitHub Action monitors the size of your CSS files and fails the build if they exceed a specified limit.

## Features

-   **Size Monitoring**: Checks both raw and gzipped sizes of CSS files.
-   **Threshold Policies**: Set maximum size limits to prevent bloat.
-   **Reporting**: Displays size breakdown in the workflow logs.
-   **Preventative**: Stops large bundles from merging into production.

## Usage

Create a workflow file (e.g., `.github/workflows/css-size.yml`):

```yaml
name: CSS Size Check
on: [pull_request]

jobs:
  check-size:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Bundle Size Watcher
        uses: ./
        with:
          pattern: 'dist/**/*.css'
          max_size_kb: '50'
          max_gzip_kb: '15'
```

## Inputs

| Input | Description | Default |
| :--- | :--- | :--- |
| `pattern` | Glob pattern for CSS files | `**/*.css` |
| `max_size_kb` | Max allowed size in KB | `100` |
| `max_gzip_kb` | Max allowed gzipped size in KB | `30` |

## Contact

Developed for Anunzio International by Anzul Aqeel.
Contact +971545822608 or +971585515742.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


---
### 🔗 Part of the "Ultimate Utility Toolkit"
This tool is part of the **[Anunzio International Utility Toolkit](https://github.com/anzulaqeel-anunzio/ultimate-utility-toolkit)**.
Check out the full collection of **180+ developer tools, scripts, and templates** in the master repository.

Developed for Anunzio International by Anzul Aqeel.
