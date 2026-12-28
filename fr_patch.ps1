param([switch]$Uninstall)
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$list = Join-Path $root 'js/plugins.js'
$plugin = Join-Path $root 'js/plugins/SlayTheAlice_FR.js'
$backup = Join-Path $root 'js/plugins.js.avant_fr'
$entry = '{"name":"SlayTheAlice_FR","status":true,"description":"Traduction FR (fan)","parameters":{}}'
$utf8 = New-Object System.Text.UTF8Encoding($false)
try {
    if (-not (Test-Path -LiteralPath $list) -or -not (Test-Path -LiteralPath (Join-Path $root 'js/plugins/kz_OptionCustomize.js'))) {
        throw "Jeu introuvable. Extrais tout le contenu du zip dans le dossier de Slay the Alice (a cote de Game.exe)."
    }
    $text = [System.IO.File]::ReadAllText($list, $utf8)
    $installed = $text.Contains('"name":"SlayTheAlice_FR"')
    if ($Uninstall) {
        if ($installed) {
            $new = [regex]::Replace($text, ',\s*' + [regex]::Escape($entry), '')
            if ($new.Contains('SlayTheAlice_FR')) { throw "Entree modifiee a la main : retire la ligne SlayTheAlice_FR de js/plugins.js." }
            [System.IO.File]::WriteAllText($list, $new, $utf8)
        }
        if (Test-Path -LiteralPath $plugin) { Remove-Item -LiteralPath $plugin }
        Write-Host "Traduction retiree."
    }
    elseif ($installed) {
        Write-Host "La traduction est deja installee."
    }
    else {
        if (-not (Test-Path -LiteralPath $plugin)) { throw "SlayTheAlice_FR.js manque dans js/plugins. Extrais tout le zip." }
        $m = [regex]::Match($text, '\}(\s*)\];\s*$')
        if (-not $m.Success) { throw "Format de js/plugins.js inattendu (jeu mis a jour ?). Rien n'a ete modifie." }
        [System.IO.File]::WriteAllText($backup, $text, $utf8)
        $new = $text.Substring(0, $m.Index + 1) + ",`n" + $entry + $text.Substring($m.Index + 1)
        [System.IO.File]::WriteAllText($list, $new, $utf8)
        Write-Host "Traduction installee ! Lance le jeu, puis choisis Francais dans les options."
    }
}
catch {
    Write-Host ("ERREUR : " + $_.Exception.Message)
    exit 1
}
