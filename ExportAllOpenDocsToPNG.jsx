// Illustrator Script: Export all open PDFs to PNG (white background, 72 PPI)
// Save as "ExportAllOpenPDFsToPNG.jsx"

for (var i = 0; i < app.documents.length; i++) {
    var doc = app.documents[i];

    // Make sure this document is active before exporting
    app.activeDocument = doc;

    var docName = doc.name.replace(/\.[^\.]+$/, ''); // remove extension
    var docPath = doc.path; // original file location

    // PNG export options
    var exportOptions = new ExportOptionsPNG24();
    exportOptions.antiAliasing = true;
    exportOptions.transparency = false; // white background
    exportOptions.artBoardClipping = true;
    exportOptions.horizontalScale = 100.0; // 100% = 72 PPI
    exportOptions.verticalScale = 100.0;

    // Export the single artboard
    var outputFile = new File(docPath + "/" + docName + ".png");
    doc.exportFile(outputFile, ExportType.PNG24, exportOptions);
}

alert("All open PDFs have been exported as PNGs (white background, 72 PPI).");