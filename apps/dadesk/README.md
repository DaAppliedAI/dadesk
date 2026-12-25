# DaDesk 0.1.0-dev.1

DaDesk is a launcher for three independently built editors. It matches sample files to editors by ID and reads their saved titles when they share one local web address.

The [entry file](main.tsx) provides the browser example. Each row points to a stable document ID and an editor path. On a shared web origin DaDesk can read the saved title for that ID. A new title changes the label while the destination stays the same. Use the [root instructions](../../README.md) to build and run it with Node 24. The [test procedure](../../docs/capability.md) describes the synthetic fixture, access assumptions and failure checks.

Da Environment integration remains unverified. The standalone edition uses local browser storage.

Aly Dawlad · Da Applied AI Lab · [MIT](../../LICENSE)
