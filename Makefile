build-v1:
	cd v1.0.0 && docker build -t impresso/impresso.github.io:v1.0.0 .

ENV ?= dev
.PHONY: challenges-check challenges-screenshots challenges-html challenges-pdf
challenges-check challenges-screenshots:
	node scripts/nodejs/capture.ts "$(ENV)"

challenges-html:
	node scripts/nodejs/challenges.ts html

challenges-pdf: challenges-html
	node scripts/nodejs/challenges.ts pdf
