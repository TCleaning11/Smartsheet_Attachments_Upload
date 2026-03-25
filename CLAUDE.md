# CLAUDE.md

## Repository Overview

Single-file Python utility that uploads `.mp3` attachments to rows in a Smartsheet sheet via the Smartsheet REST API and Python SDK. The script matches local `.mp3` filenames to `ItemID` values in a sheet, then attaches the files to the corresponding rows and updates a `Status` column cell on success.

## Files

```
Smartsheet_Attachments_Upload.py   # Main script (the entire implementation)
README.md                          # User-facing documentation
.gitignore                         # Ignores __pycache__, .venv, .vscode, settings.json
```

## Dependencies

All dependencies are standard library or third-party Python packages:

| Package | Purpose |
|---|---|
| `collections` | Detecting duplicate `ItemID` values |
| `json` | Parsing Smartsheet API JSON responses |
| `os` | Listing files in the local `.mp3` directory |
| `requests` | Direct REST calls to the Smartsheet API |
| `smartsheet` | Official Smartsheet Python SDK (file attachment upload) |
| `time` | Rate-limiting delays between API calls |

Install with:
```bash
pip install requests smartsheet-python-sdk
```

## Configuration (Before Running)

The script has several hardcoded placeholders that must be filled in before execution:

| Location | Placeholder | What to set |
|---|---|---|
| Line 8 | `headers = {}` | `{'Authorization': 'Bearer <API_TOKEN>'}` |
| Line 11 | `SheetID =` | Integer sheet ID from Smartsheet URL |
| Line 83 | `path = r'...'` | Absolute path to local directory containing `.mp3` files |
| Line 199 | `headers = {'', ...}` | Add the Bearer token as the first element |
| Line 208 | `access_token = ''` | Smartsheet API access token string |

## Script Logic Flow

1. **Fetch column IDs** — GET `/sheets/{SheetID}/columns`, build `{column_title: column_id}` dict.
2. **Fetch rows + attachments** — GET `/sheets/{SheetID}` with `include=attachments` and filtered column IDs (`ItemID`, `Status`). Strip each row down to `id`, `rowNumber`, `cells`, `attachments`.
3. **Collect existing `.mp3` attachments** — Build `SS_rows_attachments_mp3s` list from attachment names already on the sheet.
4. **Scan local directory** — Build `local_mp3s` list of all `.mp3` files under `path`.
5. **Compute diff** — `local_mp3s_not_uploaded = local_mp3s - SS_rows_attachments_mp3s` (set difference).
6. **Strip `.mp3` suffix** — Produces `local_mp3s_not_uploaded_ItemIDs` for matching against sheet `ItemID` cells.
7. **Filter sheet rows** — Remove rows that already have `.mp3` attachments or whose `ItemID` doesn't match a pending upload.
8. **Validate matches** — Print warnings for:
   - `.mp3` files with no matching `ItemID` in the sheet.
   - `ItemID` values that appear in more than one row (duplicates).
   - Both categories are excluded from upload.
9. **User confirmation** — `input()` pause before uploads begin.
10. **Upload loop** — For each remaining row:
    - Every 10th attachment triggers a 30-second `time.sleep` (rate limiting).
    - Calls `SS_client.Attachments.attach_file_to_row()` via the SDK.
    - On `SUCCESS`, sends a PUT to update the `Status` column cell.
    - Prints each uploaded filename and row number.

## Key Conventions

- **Column names are case-sensitive**: The script references `'ItemID'` and `'Status'` as dictionary keys into `SS_columnIDs`. If your sheet uses different column names, update these string literals throughout.
- **File naming convention**: `.mp3` filenames must exactly match the `ItemID` cell value with `.mp3` appended. Example: ItemID `ABC-001` expects file `ABC-001.mp3`.
- **Rate limiting**: A 2-second sleep follows every upload; a 30-second sleep fires after every 10th upload. Do not remove these without verifying the current Smartsheet API rate limits.
- **Windows path separator**: Line 231 uses `f'\{mp3}'` — a Windows backslash path. On Linux/macOS use `os.path.join(path, mp3)` instead.
- **Dual authentication**: REST calls (`requests`) use the `Authorization` header; SDK calls (`smartsheet`) use `access_token`. Both must be set.

## Development Branch

Active feature development happens on `claude/add-claude-documentation-OzTyt`. The stable branch is `master`.

## Known Issues / Limitations

- `headers` on line 199 has a syntax error: the first element is a bare string `''` instead of `'Authorization': 'Bearer <token>'`. This must be fixed before the status-update PUT calls will succeed.
- `mp3strip()` uses `rstrip('.mp3')` which strips any trailing characters in the set `{'.','m','p','3'}`, not just the literal suffix. Use `removesuffix('.mp3')` (Python 3.9+) or `[:-4]` for correctness.
- The script is not idempotent for partial runs — if interrupted mid-loop, re-running will skip already-uploaded files correctly (due to the attachment check), but the `Status` column may be inconsistent.
- No logging to file; all output goes to stdout via `print()`.
