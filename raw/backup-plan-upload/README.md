# Backup: plan upload options removed

Original copies of the files changed when the "upload your plans" options were removed.
To restore everything (overwrites later edits to these files), from the project root in PowerShell:

    Copy-Item -Recurse -Force raw\backup-plan-upload\src\* src\
    Copy-Item -Force raw\backup-plan-upload\public\assets\js\modules\build-intake.js public\assets\js\modules\build-intake.js
