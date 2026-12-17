# Commits and pushes your changes, then rebuilds the live site on Cloud Run.
#
#   .\deploy.ps1 "Updated the hero text"    commit with a message, push, rebuild
#   .\deploy.ps1                            same, with a dated default message
#
# With nothing to commit it still rebuilds, which pulls in fresh Airtable content.

param([string]$Message = "Update site $(Get-Date -Format 'yyyy-MM-dd HH:mm')")

$ErrorActionPreference = 'Stop'
$Project = 'love-poured-out'
$Branch  = 'master'

# PowerShell doesn't stop when git or gcloud fails, so check after each call.
function Assert-Ok($What) {
    if ($LASTEXITCODE -ne 0) { throw "$What failed. Stopped here." }
}

Push-Location $PSScriptRoot
try {
    $current = git branch --show-current
    Assert-Ok 'Reading the git branch'
    if ($current -ne $Branch) { throw "You're on '$current'. Switch to '$Branch' to deploy." }

    git add -A
    Assert-Ok 'git add'

    $changes = git status --short
    Assert-Ok 'git status'

    if ($changes) {
        Write-Host "`nCommitting:" -ForegroundColor Cyan
        $changes | Write-Host

        # Passed as a file so quotes in the message survive Windows PowerShell.
        $file = [System.IO.Path]::GetTempFileName()
        try {
            [System.IO.File]::WriteAllText($file, $Message)
            git commit --quiet -F $file
            Assert-Ok 'git commit'
        } finally { Remove-Item $file }
    } else {
        Write-Host "`nNothing new to commit." -ForegroundColor Cyan
    }

    Write-Host "`nPushing to GitHub..." -ForegroundColor Cyan
    git push origin $Branch
    Assert-Ok 'git push (if GitHub has newer commits, run "git pull" first)'

    Write-Host "`nRebuilding on Cloud Run (takes a few minutes)..." -ForegroundColor Cyan
    gcloud.cmd builds submit --project $Project --config cloudbuild.yaml .
    Assert-Ok 'Cloud Build'

    Write-Host "`nDone. The new version is live (Ctrl+F5 to refresh)." -ForegroundColor Green
} finally { Pop-Location }
