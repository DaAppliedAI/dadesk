![DaDesk · Research preview. An agent points to three budget changes in a folder of Spring Market files.](lab/media/banner.png)

*Open three sample files in their matching editors. The agent review in the poster illustrates the design.*

# DaDesk

DaDesk is a launcher for three independently built editors. It matches sample files to editors by ID and reads their saved titles when they share one local web address.

[Source version 0.1.0](https://github.com/DaAppliedAI/dadesk/releases/tag/v0.1.0) · [Version DOI · 10.5281/zenodo.25620105](https://doi.org/10.5281/zenodo.25620105) · [Capabilities](docs/capability.md) · [Lab records](lab/records.json) · [Contribute](CONTRIBUTING.md) · [MIT](LICENSE)

[Application checks](https://github.com/DaAppliedAI/dadesk/actions/workflows/app-check.yml) · [Lab preflight](https://github.com/DaAppliedAI/dadesk/actions/workflows/lab-check.yml) · [Checksums](https://github.com/DaAppliedAI/dadesk/releases/download/v0.1.0/SHA256SUMS) · [Posters](lab/media/)

## Build locally

Use Node.js 24, npm and Python 3. The development build uses a desktop browser and its local storage. The sample needs no account, model key or paid service. Installation downloads dependencies from npm. After the build you can work offline.

DaDesk can build without any editor. To open all three sample files, clone the four repositories into sibling directories and build the editors first. Run these commands from the parent folder.

~~~sh
for project in daslides dadocs dasheets dadesk; do
  git clone --branch v0.1.0 https://github.com/DaAppliedAI/$project.git "$project"
  (cd "$project" && npm ci --ignore-scripts && npm run check) || exit 1
done
python3 -m http.server 8080 --bind 127.0.0.1 --directory dadesk/dist
~~~

Open [the local DaDesk example](http://127.0.0.1:8080/dadesk/) in a fresh browser profile. Keep the address and port the same when reopening a file.

## Find the same deck after a title change

1. Open DaDesk and choose the first row, Garden talk. It opens in DaSlides. The other two rows lead to a document and a workbook.
2. In DaSlides, select the title at the top left, type “East Gate · Sunday” and press Enter. Use your browser’s Back button to return to DaDesk.
3. Refresh DaDesk and select East Gate · Sunday. You should see the garden talk again, with the new title. Garden notes and Plant inventory keep their own names.

**Expected result.** After a title change and reload, the first row read “East Gate · Sunday”. It reopened the same deck. The other rows opened the document and workbook.

![DaDesk lists a renamed presentation, a document and a workbook, each with its own editor icon.](docs/2.png)

## How the example works

Each row points to a stable document ID and an editor path. On a shared web origin DaDesk can read the saved title for that ID. A new title changes the label while the destination stays the same.

The [application entry](apps/dadesk/main.tsx) sets up the example. Inspect the [implementation notes](apps/dadesk/README.md), [tests](tests/) and [technical guide](docs/README.md) to adapt it.

**Compatibility.** The browser example is standalone. Da Environment is the host for integrated applications. Compatibility with a released host build has yet to be tested. This repository does not install a macOS app.

**Limits and recovery.** Build DaDesk without sibling editors. The rows explain which build is missing and contain no launch links. Build the editors in sibling folders, then rebuild DaDesk. Changes stay in the current browser profile. Use a temporary profile for a clean test. Stop the server with Control-C. To remove the example, discard that test profile and the cloned project after preserving any work you need.

## People and reuse

Project contributor and software author · [Aly Dawlad](https://github.com/alydawlad) (@alydawlad)  
Publisher · [Da Applied AI Lab](https://daappliedai.org)  
Maintainers · [DaAppliedAI](https://github.com/DaAppliedAI)

See [citation details](CITATION.cff), [credits and licences](THIRD_PARTY_NOTICES.md), [security reporting](SECURITY.md) and [changes](CHANGELOG.md).

Related projects · [DaSlides](https://github.com/DaAppliedAI/daslides) · [DaDocs](https://github.com/DaAppliedAI/dadocs) · [DaSheets](https://github.com/DaAppliedAI/dasheets)
