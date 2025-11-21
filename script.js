function targetCashout(invest) {
    return invest * 1.5;
}

function requiredLiveOdds(invest, originalOdds) {
    let cashout = targetCashout(invest);
    let liveOdds = (invest * originalOdds) / cashout;
    return liveOdds;
}

document.getElementById('oddsForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const invest = parseFloat(document.getElementById('stake').value);
    const originalOdds = parseFloat(document.getElementById('odds').value);

    if (invest > 0 && originalOdds > 1) {
        const cashoutAmount = targetCashout(invest);
        const requiredOdds = requiredLiveOdds(invest, originalOdds);
        const resultDiv = document.getElementById('result');
        resultDiv.innerHTML = `
            <strong>Cashout needed for 50% profit:</strong> ${cashoutAmount.toFixed(2)}<br>
            <strong>Required live odds:</strong> ${requiredOdds.toFixed(3)}
        `;
        resultDiv.style.display = 'block';
    }
});
