publish: test_coverage build
	npm publish --access public;

test_coverage:
	npx jest --coverage

test_badge: test_coverage
	npx jest-coverage-badges

ci: lint check_ts
	make test_coverage;
	make build;
	make check_exports;

lint:
	npx eslint index.ts test/;

lint_fix:
	npx eslint --fix index.ts test/;

check_ts:
	npx tsc --noEmit;

test:
	npx jest;

clean_before_build:
	rm -f index.d.ts;
	rm -f index.js;
	rm -f test/*.d.ts;
	rm -f test/*.js;
	rm -f test/*.d.mts;
	rm -f test/*.d.cts;
	rm -f test/*.mjs;
	rm -f test/*.cjs;


build: clean_before_build lint
	npx tsc

check_exports:
	node --input-type=module -e "import EnumObject from 'enum-object-value'; const e = new EnumObject({ A: 1 }); if (e.get('A') !== 1) throw new Error('ESM export failed');"
	node -e "const EnumObject = require('enum-object-value').default; const e = new EnumObject({ A: 1 }); if (e.get('A') !== 1) throw new Error('CJS export failed');"

.PHONY: test