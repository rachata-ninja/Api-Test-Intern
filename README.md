# Books API Mock for Bruno

This workspace contains:

- a stateful `mountebank` mock API for `books`
- a Bruno collection structure ready for API test practice
- a one-command runner that starts the mock and runs Bruno tests

## Run

```bash
npm install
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
bash bruno.sh
```

## Layout

- `mountebank/books-imposter.json` - stateful mock API definition
- `bruno/books-api` - Bruno collection structure
