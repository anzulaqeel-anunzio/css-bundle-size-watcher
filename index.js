// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

/*
 * Developed for Anunzio International by Anzul Aqeel
 * Contact +971545822608 or +971585515742
 */

const core = require('@actions/core');
const glob = require('glob');
const fs = require('fs');
const gzipSize = require('gzip-size');
const prettyBytes = require('pretty-bytes');

async function run() {
    try {
        const pattern = core.getInput('pattern') || '**/*.css';
        const maxSizeKb = parseFloat(core.getInput('max_size_kb')) || 100;
        const maxGzipKb = parseFloat(core.getInput('max_gzip_kb')) || 30;

        // Convert KB to Bytes
        const maxSizeBytes = maxSizeKb * 1024;
        const maxGzipBytes = maxGzipKb * 1024;

        console.log(`Checking files matching: ${pattern}`);
        console.log(`Limits: Raw < ${maxSizeKb}KB, Gzip < ${maxGzipKb}KB`);

        glob(pattern, { ignore: 'node_modules/**' }, async (err, files) => {
            if (err) {
                core.setFailed(err.message);
                return;
            }

            if (files.length === 0) {
                console.log('No CSS files found.');
                return;
            }

            let failed = false;

            for (const file of files) {
                const content = fs.readFileSync(file);
                const size = content.length;
                const gzip = await gzipSize(content);

                console.log(`\nFile: ${file}`);
                console.log(`  Raw:  ${prettyBytes(size)} (Limit: ${prettyBytes(maxSizeBytes)})`);
                console.log(`  Gzip: ${prettyBytes(gzip)} (Limit: ${prettyBytes(maxGzipBytes)})`);

                if (size > maxSizeBytes) {
                    console.error(`  [FAIL] Raw size allowed exceeded.`);
                    core.error(`${file} raw size (${prettyBytes(size)}) exceeds limit of ${prettyBytes(maxSizeBytes)}`);
                    failed = true;
                }

                if (gzip > maxGzipBytes) {
                    console.error(`  [FAIL] Gzip size allowed exceeded.`);
                    core.error(`${file} gzip size (${prettyBytes(gzip)}) exceeds limit of ${prettyBytes(maxGzipBytes)}`);
                    failed = true;
                }
            }

            if (failed) {
                core.setFailed('One or more CSS files exceeded the size limits.');
            } else {
                console.log('\nSuccess! All files are within size limits.');
            }
        });

    } catch (error) {
        core.setFailed(error.message);
    }
}

run();

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel
