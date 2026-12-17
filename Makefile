.DEFAULT_GOAL := dev
.PHONY:
.SILENT:

build:
	yarn build

dev:
	yarn dev

install:
	yarn install

lint:
	yarn lint

serve:
	yarn serve

typecheck:
	yarn typecheck

validate: typecheck lint
