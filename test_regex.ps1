$t = Get-Content -Raw -Path "pages/game/freefire.html"
$p = '(?s)PLAYER INFORMATION.*btn-add-to-cart'
Write-Host "Regex match simple:" ([regex]::IsMatch($t, $p, [System.Text.RegularExpressions.RegexOptions]::Singleline))
$p2 = '(?s)<div class="game-section">.*btn-add-to-cart'
Write-Host "Regex match section:" ([regex]::IsMatch($t, $p2, [System.Text.RegularExpressions.RegexOptions]::Singleline))
$p3 = '(?s)<div class="game-section">.*<button class="btn-topup" id="btn-add-to-cart" onclick="addToCart\(\)" disabled>ADD TO CART'
Write-Host "Regex match button:" ([regex]::IsMatch($t, $p3, [System.Text.RegularExpressions.RegexOptions]::Singleline))
$p4 = '(?s)<button class=\"btn-topup\" id=\"btn-add-to-cart\" onclick=\"addToCart\(\)\" disabled>ADD TO CART(?:\s*⟶)?</button>'
Write-Host "Regex match button advanced:" ([regex]::IsMatch($t, $p4, [System.Text.RegularExpressions.RegexOptions]::Singleline))
