$projectRoot = "c:\Users\shubhu\OneDrive\Desktop\New folder (3)\SarasEduHub\src"

Write-Host "Processing JS/JSX files under $projectRoot"
$files = Get-ChildItem -Path $projectRoot -Recurse -Include "*.jsx","*.js"

foreach ($file in $files) {
    Write-Host "Fixing: $($file.FullName)"
    $text = Get-Content $file.FullName -Raw -ErrorAction Stop
    $orig = $text

    # Remove export type / interface blocks (multiline)
    $text = [regex]::Replace($text, '(?ms)^(?:export\s+)?(?:type|interface)\s+\w+\s*\{.*?^\}\s*;?', '')

    # Remove simple 'type =' one-line aliases
    $text = [regex]::Replace($text, '(?m)^(?:export\s+)?type\s+\w+\s*=\s*[^\n;]+;?', '')

    # Remove React.FC or other annotated component types e.g. : React.FC<Props>
    $text = [regex]::Replace($text, ':\s*React\.[A-Za-z0-9_<>\|,\s]*', '')

    # Replace useState<...> with useState
    $text = $text -replace 'useState<[^>]+>', 'useState'

    # Remove 'as' type assertions: e.g. value as SomeType
    $text = [regex]::Replace($text, '\s+as\s+[A-Za-z0-9_<>\|\[\]\s\'\"]+', '')

    # Remove TypeScript non-null assertion '!' after identifiers (a!: string -> a)
    $text = $text -replace '([A-Za-z0-9_\)\]\>])\s*!\b', '$1'

    # Remove parameter type annotations inside parentheses: (a: string, b: number) -> (a, b)
    $text = [regex]::Replace($text, '([\(,]\s*)([A-Za-z0-9_]+)\s*:\s*[^,\)\n]+', '$1$2')

    # Remove variable declarations with type: const x: string = -> const x =
    $text = [regex]::Replace($text, '\b(const|let|var)\s+([A-Za-z0-9_]+)\s*:\s*[^=;\n]+(?==|=)', '$1 $2')

    # Remove return type annotations for functions: function foo(): JSX.Element { -> function foo() {
    $text = [regex]::Replace($text, '([\)\>\w\s\]\)]+)\)\s*:\s*[A-Za-z0-9_\[\]\<\>\|\s]+\s*\{', '$1) {')

    # Remove generic type parameters in function names or calls e.g. React.FC<Props> -> React.FC
    $text = [regex]::Replace($text, '<\s*[A-Za-z0-9_,\s\|\<\>\[\]\']+\s*>', '')

    # Trim excessive blank lines
    $text = [regex]::Replace($text, '\n{3,}', "`n`n")

    if ($text -ne $orig) {
        Set-Content -Path $file.FullName -Value $text -Force
        Write-Host "Updated: $($file.FullName)"
    } else {
        Write-Host "No changes: $($file.FullName)"
    }
}

Write-Host "Finished processing files."
