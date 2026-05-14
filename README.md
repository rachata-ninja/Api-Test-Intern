# Books API Mock for Bruno

This workspace contains:

- a stateful `mountebank` mock API for `books`
- a Bruno collection structure ready for API test practice
- a one-command runner that starts the mock and runs Bruno tests

## Run

```bash
npm install
npm run test:books
```

## Data-driven Bruno structure

```text
test/
├── data/
├── environments/
├── Feature-booksCrud/
├── bruno.json
└── bruno.sh
```

Run the scenario-based flow with:

```bash
npm run test:books:scenarios
# or
bash test/bruno.sh all
bash test/bruno.sh success
bash test/bruno.sh alternative
```

## Layout

- `mountebank/books-imposter.json` - stateful mock API definition
- `bruno/books-api` - Bruno collection structure
- `scripts/run-books-tests.mjs` - starts mock, runs `bru run`, stops mock
- `scripts/run-bruno-books-scenarios.mjs` - scenario runner that passes `--json-file-path`