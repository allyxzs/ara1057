.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1057 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1057 demo

grafico:
	./bin/ara1057 grafico > assets/grafico.svg

serve:
	./bin/ara1057 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1057 grafico > /tmp/ara1057-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1057-grafico-check.svg
	./bin/ara1057 demo > /dev/null
	./bin/ara1057 demo --lang pt > /dev/null
	./bin/ara1057 demo --lang es > /dev/null
	./bin/ara1057 atlas exemplo/ecopontos.json > /dev/null
	./bin/ara1057 find glass > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
