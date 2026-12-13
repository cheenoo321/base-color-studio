# Version 0.1.5.2

Palette editing: tap Edit swatches, select a swatch, move Earlier/Later or explicitly Delete and confirm. Long press never deletes. Gradient stops: select a handle, then tap a saved swatch, use the native stop picker, enter HEX and Apply, or Use current color.

# Version 0.1.5.1
Recover narrow clear spaces before assigning colors beneath original ink; gap closing still separates initial regions. Existing saved maps require recalculation to benefit, which clears colors.

# Base Color Studio 0.1.2 — editor

Experimental, local-only PNG segmentation and region filling. No external dependencies, uploads or analytics.

## Windows test
Extract the ZIP, open the folder in VS Code, and open a terminal in that folder. Run `py -m http.server 8000` (requires Python 3; alternatively use a local HTTP server such as VS Code Live Server). Open http://localhost:8000 in your browser. Do not double-click index.html: browsers may block the worker on file URLs.

## iPad
Publish the contents of this folder (not the outer folder) to an HTTPS static host such as GitHub Pages. Open its URL in Safari and use Share > Add to Home Screen. Keep private artwork out of the repository; import it locally through the app. Offline caching is included but has not been tested on iPad. Landscape recommended.

## Test workflow
1. Import the original transparent lineart PNG.
2. Change View to Region map. Outside is checkerboard. Distinct colors denote detected regions, not actual character colors.
3. Adjust ink threshold (lower catches fainter ink), grain closing radius and gap closing radius, then Recalculate regions. Radii are full-resolution pixels; closing can also erase narrow spaces. Recalculation clears colors/history after confirmation.
4. Fill mode: tap or drag with Pencil or mouse; applies on release. Select mode: tap regions to toggle selection, then Fill selected regions. Clear region removes its fill. Fingers pan/pinch; mouse wheel zooms.
5. Colors only view inspects edges. Export colors downloads a transparent full-resolution PNG without lineart.

## Limits
This is the 0.1.2 editor, not the complete 0.1 editor. No gradients, hints, character recognition, automatic semantic merging, or persistent project saves yet. Outer background is estimated as the largest edge-connected region; enclosed negative spaces may require clearing manually. Nearest-region assignment covers line pixels but is not perfect edge reconstruction. No original artwork is bundled. Browser UI, Apple Pencil behavior and offline installation are not yet device-tested. Keep a copy of exported work before leaving the app.

## 0.1.1 changes
Silhouette inset: positive shrinks the outer color mask, negative expands it (may spill). Link selected regions to fill or clear them together; unlink releases the entire selected group. Linking does not recolor existing fills and is not itself undoable. Recalculation resets links and colors. Checkerboard drawing now clips to visible viewport.

## 0.1.1.1 hotfix
Cropped regions touching the canvas edge are now fillable by default, except the largest edge-connected region (presumed background). Other regions remain transparent until filled. If the intended region is the largest, or the entire canvas is artwork, enable Allow filling all edge regions and recalculate before coloring. Recalculation clears fills and history.

## 0.1.2
New persistent local swatches (save with + Save; hold or right-click to remove), hex entry, base-color eyedropper, single/multi selection, clear selected colors, canvas-only view, zoom buttons and keyboard shortcuts V/F/I/E/H, Escape, Ctrl/Cmd-Z and Shift-Ctrl/Cmd-Z. Region linking and unlinking are now undoable. Processing settings are collapsible. Prior cropped-edge fix retained. Palette only is persistent, not artwork.

## 0.1.3 gradients
Select one or more regions, choose Gradient (G), set the start via the main color and end via New gradient end, then draw a line. Drag endpoints or intermediate stops; tap the line to insert a stop using the active color. Edit selected stop color/opacity in the side panel, or double-click a handle to open its color picker. Finish editing clears selection; select Gradient and tap an existing gradient to edit it again. Undo/redo includes gradient edits. PNG exports flattened colors only. Gradient previews use full-resolution rendering and may lag on iPad. Existing segmentation is unchanged.

## 0.1.3.1
Actual fill boundaries view overlays region borders on unchanged original lineart. Fine pencil preset reduces closing and lowers opacity threshold; experimental, not guaranteed optimal. Recalculate clears existing assignments. Original preset restores previous settings. Gradient behavior unchanged.

## 0.1.4
Save project writes a .bcs file containing original lineart, exact region map, linked regions, flat fills, editable gradients and palette. Open project restores these without recalculation. Undo/redo starts fresh on reopen. Export colors still produces the transparent color-only PNG. Project files contain your artwork; keep them private.

For desktop version testing, stop Live Server in the previous VS Code window, open this extracted folder using File > Open Folder, then right-click its index.html > Open with Live Server. If an old service worker still serves the previous version, use a different port (e.g. 5501) or clear the old site's service worker/cache. Check the header says 0.1.4.
