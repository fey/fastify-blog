install:
	npm ci

test:
	npm test

lint:
	echo 'todo'

lint-fix:
	echo 'todo'

start:
	npm run start

dev:
	npm run dev

update-deps:
	npx ncu -u

compose-db:
	docker compose up db

db-migrate:
	npx typeorm-ts-node-esm -d src/datasource.ts migration:run

db-rollback:
	npx typeorm-ts-node-esm -d src/datasource.ts migration:revert
