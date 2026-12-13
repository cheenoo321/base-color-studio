# Base Color Studio 0.1.7

Adds named locally saved palettes (new, copy, rename, delete, switch), and a native system color picker inside the custom disc. Use its color sampling control if offered by iPadOS; webpage cannot directly sample outside its own canvas. Existing swatches migrate to General. Opening a project imports its palette separately. All previous tools retained. Host all files at repository root; refresh after deployment.

# Base Color Studio 0.1.5.3

Import images supports multiple PNG/JPEG files; select the active image in Pages. Each page retains its edits and undo history in the current session. Save each page as a .bcs project before closing; export each separately. All detected regions are fillable, including the background, which remains transparent until painted. Older projects retain their old region maps; recalculating removes old locks but clears coloring. Silhouette inset removed because it depends on a locked background. Serve over HTTP or HTTPS; GitHub Pages supports installation.

## 0.1.6.1
Smooth gradient interpolation (toggle per gradient) and deterministic dithering. Export page or Export all prepares full-resolution transparent PNGs for the iOS share sheet; select Save Images if offered. Uncolored pages skipped. Individual downloads and image previews are fallback options. Photos permissions and transparency preservation need device testing.

## 0.1.6.1
Independent persistent gradient start/end colors, simplified stop controls, two-finger tap undo, resizable persistent side panels and browser zoom suppression. Existing opacity values in saved gradients are retained. Physical iPad gesture testing is pending.

## 0.1.6.1
Correction brush (B) and eraser (R) edit the color layer independently of region detection. Strokes are replayed over fills and gradients, retained per page and in .bcs projects, and included in PNG export. Undo/redo works per stroke. Recalculating regions clears corrections as well. Fixed-size round brush in image pixels.

0.1.6.1: Custom HSV disc picker for fill and gradient colors; rounded previews; frame-coalesced correction redraws.
