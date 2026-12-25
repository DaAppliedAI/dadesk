# DaDesk capability checks

**Objective.** Find the same deck after a title change. Check the result with a synthetic fixture and repeat it after reloading. This is an implementation check for 0.1.0-dev.1. It makes no claim about user outcomes.

## Reopen a renamed deck from a collection

`reopen-a-renamed-sample` · A project organiser

**Starting point.** Open DaDesk and choose the first row, Garden talk. It opens in DaSlides. The other two rows lead to a document and a workbook.

**Check.** In DaSlides, select the title at the top left, type “East Gate · Sunday” and press Enter. Use your browser’s Back button to return to DaDesk. Refresh DaDesk and select East Gate · Sunday. You should see the garden talk again, with the new title. Garden notes and Plant inventory keep their own names.

**Expected result.** After a title change and reload, the first row read “East Gate · Sunday”. It reopened the same deck. The other rows opened the document and workbook.

Use the local web server in the README to share titles across pages. File URLs can isolate browser storage. This sample collection does not scan your Mac or connect to cloud drives.

## Open a sample in its matching editor

`route-a-sample` · A project organiser

**Starting point.** Use the assembled DaDesk build with all three editors.

**Check.** Open each row from a fresh collection. Compare the editor title with the sample name, then return before trying the next row.

**Expected result.** The presentation, document and workbook open in DaSlides, DaDocs and DaSheets respectively.

Editors missing at build time remain unavailable. No other files are indexed.

## Reproduce the result

Use the [build instructions](../README.md) and inspect the [fixture](../apps/dadesk/main.tsx). The desktop browser can read and write its local storage. No account or external service is required after installation. The interface under test is the browser edition. There is no verified Da Environment host version.

1. Open DaDesk and choose the first row, Garden talk. It opens in DaSlides. The other two rows lead to a document and a workbook.
2. In DaSlides, select the title at the top left, type “East Gate · Sunday” and press Enter. Use your browser’s Back button to return to DaDesk.
3. Refresh DaDesk and select East Gate · Sunday. You should see the garden talk again, with the new title. Garden notes and Plant inventory keep their own names.

**Observed on macOS 27.0.1, arm64, Chromium, Node 24.18.1 and npm 11.16.0.** After a title change and reload, the first row read “East Gate · Sunday”. It reopened the same deck. The other rows opened the document and workbook.

**Failure and recovery.** Build DaDesk without sibling editors. The rows explain which build is missing and contain no launch links. Build the editors in sibling folders, then rebuild DaDesk. A fresh profile isolates the fixture. Keep the original profile to return to its earlier state. The test covers a single local origin and provides no cross-device portability guarantee.

## Shared implementation

The three editors implement the same task, `reopen-local-edit`. DaDesk reads the title and routes to the provider. It does not implement the editor write itself.

| Provider | Fixture ID | Observed result |
| --- | --- | --- |
| [DaSlides](https://github.com/DaAppliedAI/daslides) | garden-slides | After a reload, slide 1 kept “Ask which beds get the morning sun.” Presenting from slide 2 opened “Where to plant”. |
| [DaDocs](https://github.com/DaAppliedAI/dadocs) | garden-doc | The opening paragraph kept “Water on Sunday.” after reload. The Saturday heading and the instruction to move the watering cans were still present. |
| [DaSheets](https://github.com/DaAppliedAI/dasheets) | garden-sheet | Changing B2 from 3 to 6 recalculated B4 from 7 to 10 and E4 from 47 to 62. After reloading, B4 still used =SUM(B2:B3). |

See [the Lab manifest](../lab/records.json) for the version and provider relationships. The [shared package inventory](../shared.json) records source digests. Treat a change in those digests as a reason to test each affected provider.
