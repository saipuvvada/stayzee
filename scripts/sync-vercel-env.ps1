# Upload the variables in .env.local to a Vercel project.
#
# Usage (after `npx vercel login`):
#   .\scripts\sync-vercel-env.ps1 -Project stayzee
#   .\scripts\sync-vercel-env.ps1 -Project stayzee -Scope my-team
#
# Existing values for the same name/environment are replaced.
# After it finishes, redeploy so the new variables take effect:
#   npx vercel --prod

param(
  [Parameter(Mandatory = $true)][string]$Project,
  [string]$Scope = "",
  [string]$Environments = "production,preview,development",
  [string]$EnvFile = ".env.local",
  [string]$ProductionUrl = "https://stayzee.vercel.app",
  [switch]$DryRun
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path $EnvFile)) {
  throw "Could not find $EnvFile in the current directory."
}

$scopeArgs = @()
if ($Scope) { $scopeArgs = @("--scope", $Scope) }

if (-not $DryRun) {
  $who = (npx vercel whoami 2>&1 | Out-String).Trim()
  if ($LASTEXITCODE -ne 0 -or $who -match "Logged out") {
    throw "You are not logged in to Vercel. Run: npx vercel login"
  }

  Write-Host "Linking to project '$Project' ..."
  npx vercel link --yes --project $Project @scopeArgs | Out-Null
  if ($LASTEXITCODE -ne 0) { throw "Could not link to project '$Project'." }
}

$pairs = [ordered]@{}
foreach ($line in Get-Content $EnvFile) {
  if ($line -match '^\s*#' -or $line -notmatch '=') { continue }
  $index = $line.IndexOf('=')
  $name = $line.Substring(0, $index).Trim()
  $value = $line.Substring($index + 1).Trim()
  if (($value.StartsWith('"') -and $value.EndsWith('"')) -or
      ($value.StartsWith("'") -and $value.EndsWith("'"))) {
    $value = $value.Substring(1, $value.Length - 2)
  }
  if ($name) { $pairs[$name] = $value }
}

if ($pairs.Count -eq 0) { throw "No variables found in $EnvFile." }

$envList = $Environments.Split(',') | ForEach-Object { $_.Trim() } | Where-Object { $_ }

foreach ($name in $pairs.Keys) {
  foreach ($environment in $envList) {
    $value = $pairs[$name]
    if ($name -eq "NEXT_PUBLIC_APP_URL" -and $environment -eq "production" -and $ProductionUrl) {
      $value = $ProductionUrl
    }
    $length = $value.Length
    if ($DryRun) {
      Write-Host "  [dry-run] $name -> $environment (length $length)"
      continue
    }
    Write-Host "  $name -> $environment"
    npx vercel env rm $name --environment $environment --confirm-name $name @scopeArgs 2>&1 | Out-Null
    $value | npx vercel env add $name --environment $environment --yes @scopeArgs 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) {
      Write-Warning "Failed to set $name for $environment"
    }
  }
}

Write-Host ""
Write-Host "Done. Redeploy for the values to take effect:"
Write-Host "  npx vercel --prod --project $Project"
