param(
  [string]$Scenario = 'all'
)

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
node (Join-Path $scriptDir '..\scripts\run-bruno-books-scenarios.mjs') $Scenario