$path = 'c:\Users\HP1\Downloads\the_guard_family\src\i18n\translations.js'
$text = Get-Content -LiteralPath $path -Raw -Encoding UTF8
$text = $text -replace '‘', "'"
$text = $text -replace '’', "'"
$text = $text -replace '“', '"'
$text = $text -replace '”', '"'
Set-Content -LiteralPath $path -Value $text -Encoding UTF8
Write-Host "Done: contains smart singles " + ($text -match '[‘’]') + ", smart doubles " + ($text -match '[“”]')
