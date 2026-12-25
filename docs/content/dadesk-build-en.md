# Run DaDesk from source

Use Node 24, npm and a local HTTP server. The commands below use Python 3 to serve the build.

## Build and test {#build}

Build the three editor repositories first, as siblings named daslides, dadocs and dasheets. The DaDesk build copies each available editor into dist. A missing editor stays labelled in the list. Run these commands from the repository root.

~~~sh
npm ci --ignore-scripts
npm run check
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
~~~

## Verify the result {#verify}

Open `http://127.0.0.1:8080/dadesk/` and [try the example](#dadesk.start.en). Leave the server running until you finish. Press Control and C together to stop it.

## Change the example {#edit}

Start in `apps/dadesk/main.tsx`. Each row points to a stable document ID and an editor path. On a shared web origin DaDesk can read the saved title for that ID. A new title changes the label while the destination stays the same. Run the checks again after a change. Use a fresh browser profile for the initial state.
