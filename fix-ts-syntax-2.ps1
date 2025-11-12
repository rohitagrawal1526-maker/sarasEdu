$projectRoot = "c:\Users\shubhu\OneDrive\Desktop\New folder (3)\SarasEduHub\src"
Write-Host "Running targeted TS-syntax fixes under $projectRoot"
$files = Get-ChildItem -Path $projectRoot -Recurse -Include "*.jsx","*.js"
foreach ($file in $files) {
    Write-Host "Processing: $($file.FullName)"
    $text = Get-Content $file.FullName -Raw
    $orig = $text

    # 1) Remove 'type' specifiers inside import braces: import { a, type B, c } from '...'
    $text = [regex]::Replace($text, '(import\s*\{[^}]*\})', { param($m) $m.Value -replace '\btype\s+' , '' } )

    # 2) Remove ': React.ComponentProps<...>' after destructured params: function X({a, ...}: React.ComponentProps<typeof Y>) -> function X({a, ...})
    $text = [regex]::Replace($text, '(\}\s*\)\s*):\s*React\.ComponentProps<[^>]+>)', ')')
    $text = [regex]::Replace($text, '(\}\s*\:)\s*React\.ComponentProps<[^>]+>', '}')
    # Also handle patterns without closing paren on same line
    $text = [regex]::Replace($text, '(\}\s*\)\s*):\s*[^\s\{\)]+', ')')

    # 3) Remove 'interface ... { ... }' blocks
    $text = [regex]::Replace($text, '(?ms)^\s*interface\s+\w+\s*\{.*?^\s*\}', '')

    # 4) Remove 'React.FormEvent' / other param type annotations in arrow functions and function declarations
    # (param: Type) -> (param)
    $text = [regex]::Replace($text, '(\(\s*[^\)]*?)\b([A-Za-z0-9_]+)\s*:\s*[A-Za-z0-9_\.<>\|\[\]\,\s\'\"]+(?=[,\)])', '$1$2')

    # 5) Remove lingering ': Type' after variable declarations (const x: Type = -> const x =)
    $text = [regex]::Replace($text, '\b(const|let|var)\s+([A-Za-z0-9_]+)\s*:\s*[A-Za-z0-9_\<\>\[\]\|\,\s\'\"]+\s*(=)', '$1 $2 $3')

    # 6) Remove 'as Type' occurrences
    $text = [regex]::Replace($text, '\s+as\s+[A-Za-z0-9_\<\>\[\]\.\'\"\|,\s]+', '')

    # 7) Remove leftover generic type params on identifiers e.g. Component<Props> -> Component
    $text = [regex]::Replace($text, '([A-Za-z0-9_\.]+)\s*<\s*[A-Za-z0-9_\,\|\s\<\>\[\]"\']+\s*>', '$1')

    # 8) Normalize multiple blank lines
    $text = [regex]::Replace($text, '\n{3,}', "`n`n")

    if ($text -ne $orig) {
        Set-Content -Path $file.FullName -Value $text -Force
        Write-Host "Updated: $($file.FullName)"
    }
}
Write-Host "Targeted fixes complete."