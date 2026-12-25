# Developing DaDesk

[Build and run](../README.md) · [Source entry](../apps/dadesk/main.tsx) · [Capabilities](capability.md) · [Validation](../lab/README.md)

Each row points to a stable document ID and an editor path. On a shared web origin DaDesk can read the saved title for that ID. A new title changes the label while the destination stays the same.

## Follow the example

1. Open DaDesk and choose the first row, Garden talk. It opens in DaSlides. The other two rows lead to a document and a workbook.
2. In DaSlides, select the title at the top left, type “East Gate · Sunday” and press Enter. Use your browser’s Back button to return to DaDesk.
3. Refresh DaDesk and select East Gate · Sunday. You should see the garden talk again, with the new title. Garden notes and Plant inventory keep their own names.

![DaDesk lists a renamed presentation, a document and a workbook, each with its own editor icon.](2.png)

## Recover a saved change

Build DaDesk without sibling editors. The rows explain which build is missing and contain no launch links. Build the editors in sibling folders, then rebuild DaDesk.

## Edit the guide

The [source articles](content/) and their navigation metadata travel with this project. The shared reader consumes the stable section IDs. The instructions above work directly on GitHub.

## Other projects

[DaSlides](https://github.com/DaAppliedAI/daslides) · [DaDocs](https://github.com/DaAppliedAI/dadocs) · [DaSheets](https://github.com/DaAppliedAI/dasheets)
