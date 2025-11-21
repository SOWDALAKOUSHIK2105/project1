function targetCashout(stake) {
    return stake * 1.5;
}

function requiredLiveOdds(stake, originalOdds) {
    let cashout = targetCashout(stake);
    let liveOdds = (stake * originalOdds) / cashout;
    return liveOdds;
}

document.getElementById('oddsForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const stake = parseFloat(document.getElementById('stake').value);
    const originalOdds = parseFloat(document.getElementById('odds').value);

    if (stake > 0 && originalOdds > 1) {
        const cashoutAmount = targetCashout(stake);
        const requiredOdds = requiredLiveOdds(stake, originalOdds);
        const resultDiv = document.getElementById('result');
        resultDiv.innerHTML = `
            <strong>Cashout needed for 50% profit:</strong> ${cashoutAmount.toFixed(2)}<br>
            <strong>Required live odds:</strong> ${requiredOdds.toFixed(3)}
        `;
        resultDiv.style.display = 'block';
    }
});