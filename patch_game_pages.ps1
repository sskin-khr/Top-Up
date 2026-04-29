$root = Join-Path $PSScriptRoot 'pages\game'

$html_old = '(?s)<button class="btn-topup" id="btn-add-to-cart" onclick="addToCart\(\)" disabled>ADD TO CART(?:\s*⟶)?</button>'

$html_new = @'
            <div class="game-section">
                <div class="game-section-title">PLAYER INFORMATION</div>
                <div class="form-row">
                    <div>
                        <label class="form-label">USER ID *</label>
                        <input class="form-input" id="topup-userid" placeholder="Enter your User ID" required>
                    </div>
                    <div>
                        <label class="form-label">NICKNAME (OPTIONAL)</label>
                        <input class="form-input" id="topup-nick" placeholder="Your in-game nickname">
                    </div>
                </div>
            </div>

            <div class="game-section payment-methods">
                <div class="game-section-title">PAYMENT METHOD</div>
                <div class="payment-options" id="payment-options"></div>
            </div>

            <button class="btn-pay" id="btn-pay-now" onclick="payNow()">PAY NOW ⟶</button>
            <button class="btn-topup" id="btn-add-to-cart" onclick="addToCart()" disabled>ADD TO CART ⟶</button>
'@

$insert_point = '(?s)            selectedDiamond = null;\r?\n        }\r?\n\r?\n        function updateCartCount\(\) \{'

$insert_block = @'
            selectedDiamond = null;
        }

        function renderPaymentOptions() {
            const container = document.getElementById('payment-options');
            container.innerHTML = AVAILABLE_PAYMENT_METHODS.map(method => `
                <label class="payment-option">
                    <input type="radio" name="paymentMethod" value="${method}" ${selectedPaymentMethod === method ? 'checked' : ''} onchange="selectPaymentMethod('${method}')">
                    <span>${method}</span>
                </label>
            `).join('');
        }

        function selectPaymentMethod(method) {
            selectedPaymentMethod = method;
            localStorage.setItem('selectedPayment', method);
        }

        function payNow() {
            const userId = document.getElementById('topup-userid').value;
            const nickname = document.getElementById('topup-nick').value;

            if (!userId) {
                showToast('Please enter your User ID', 'error');
                return;
            }

            if (!selectedDiamond) {
                showToast('Please select a diamond package', 'error');
                return;
            }

            if (!selectedPaymentMethod) {
                showToast('Please select a payment method', 'error');
                return;
            }

            const cartItem = {
                id: currentGame.id + '_' + Math.random(),
                game: currentGame.name,
                gameId: currentGame.id,
                diamond: selectedDiamond.amt,
                price: selectedDiamond.price,
                userId: userId,
                nickname: nickname
            };

            let cart = JSON.parse(localStorage.getItem('cart') || '[]');
            cart.push(cartItem);
            localStorage.setItem('cart', JSON.stringify(cart));
            localStorage.setItem('selectedPayment', selectedPaymentMethod);

            window.location.href = '../payment/payment.html';
        }

        function updateCartCount() {
'@

$render_call = '            renderDiamonds(currentGame.diamonds);'

Get-ChildItem -Path $root -Filter '*.html' | Sort-Object Name | ForEach-Object {
    if ($_.Name -ieq 'mlbb.html') { return }

    $text = Get-Content -Path $_.FullName -Raw
    if ($text -match 'payment-options') {
        Write-Host "$($_.Name): already patched"
        return
    }

    if (-not [regex]::IsMatch($text, $html_old, [System.Text.RegularExpressions.RegexOptions]::Singleline)) {
        Write-Host "$($_.Name): HTML block not found, skipping"
        return
    }

    $text = [regex]::Replace($text, $html_old, $html_new, [System.Text.RegularExpressions.RegexOptions]::Singleline)

    $pattern = "const PAGE_GAME_ID = '([a-z0-9-]+)';\r?\n        let currentGame = null;\r?\n        let selectedDiamond = null;\r?\n"
    $regex = [regex]::new($pattern, [System.Text.RegularExpressions.RegexOptions]::Singleline)
    if (-not $regex.IsMatch($text)) {
        Write-Host "$($_.Name): JS header not found, skipping"
        return
    }
    $text = $regex.Replace($text, { param($match)
        $id = $match.Groups[1].Value
        return "const PAGE_GAME_ID = '$id';`r`n        const AVAILABLE_PAYMENT_METHODS = ['GoPay', 'DANA', 'ShopeePay', 'Bank Transfer'];`r`n        let currentGame = null;`r`n        let selectedDiamond = null;`r`n        let selectedPaymentMethod = localStorage.getItem('selectedPayment') || AVAILABLE_PAYMENT_METHODS[0];`r`n"
    }, 1)

    if (-not [regex]::IsMatch($text, $insert_point, [System.Text.RegularExpressions.RegexOptions]::Singleline)) {
        Write-Host "$($_.Name): JS insert point not found, skipping"
        return
    }

    $text = [regex]::Replace($text, $insert_point, $insert_block, [System.Text.RegularExpressions.RegexOptions]::Singleline)

    if ($text -notcontains $render_call) {
        Write-Host "$($_.Name): renderDiamonds call missing, skipping"
        return
    }
    $text = $text.Replace($render_call, $render_call + "`r`n            renderPaymentOptions();")

    Set-Content -Path $_.FullName -Value $text -Encoding utf8
    Write-Host "$($_.Name): patched"
}
