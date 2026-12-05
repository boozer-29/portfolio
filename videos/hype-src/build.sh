#!/bin/bash
# concatenates the parts into hype.js and syntax-checks it as an ES module
cd "$(dirname "$0")" && cat part_a.js part_b.js part_b2.js part_b3.js $(ls part_c[0-9]*.js | sort) part_d.js > hype.js && cp hype.js "${TMPDIR:-/tmp}/hype_check.mjs" && node --check "${TMPDIR:-/tmp}/hype_check.mjs" && echo build ok
