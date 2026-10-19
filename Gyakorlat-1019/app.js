document.getElementById('workerForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const nev = document.getElementById('nev');
    const eletkor = document.getElementById('eletkor');
    const munkahely = document.getElementById('munkahely');
    const fizetes = document.getElementById('fizetes');
    const leiras = document.getElementById('leiras');
    const vegzettseg = document.getElementById('vegzettseg');
    const nemNo = document.getElementById('nemNo');
    const nemFerfi = document.getElementById('nemFerfi');
    const errorBox = document.getElementById('errorBox');

    const inputs = [nev, eletkor, munkahely, fizetes, leiras, vegzettseg];
    inputs.forEach(input => input.classList.remove('input-error'));
    errorBox.innerHTML = '';
    errorBox.style.display = 'none';

    let errors = [];

    if (nev.value.trim() === '' || nev.value.trim().length < 10) {
        nev.classList.add('input-error');
        errors.push('A név megadása kötelező, és legalább 10 karakter hosszúnak kell lennie!');
    }

    const korVal = Number(eletkor.value);
    if (eletkor.value.trim() === '' || isNaN(korVal) || korVal < 0 || korVal > 120) {
        eletkor.classList.add('input-error');
        errors.push('Az életkor megadása kötelező, és 0 és 120 közötti számnak kell lennie!');
    }

    if (munkahely.value.trim() === '' || munkahely.value.trim().length < 5) {
        munkahely.classList.add('input-error');
        errors.push('A munkahely megadása kötelező, és legalább 5 karakter hosszúnak kell lennie!');
    }

    const fizVal = Number(fizetes.value);
    if (fizetes.value.trim() === '' || isNaN(fizVal) || fizVal < 200) {
        fizetes.classList.add('input-error');
        errors.push('A fizetés megadása kötelező, és legalább 200 eFt kell legyen!');
    }

F
    if (leiras.value.trim() === '' || leiras.value.trim().length < 200) {
        leiras.classList.add('input-error');
        errors.push('A munkaköri leírás megadása kötelező, és legalább 200 karakter hosszúnak kell lennie!');
    }

    if (vegzettseg.value === '') {
        vegzettseg.classList.add('input-error');
        errors.push('A legmagasabb iskolai végzettség kiválasztása kötelező!');
    }

    if (!nemNo.checked && !nemFerfi.checked) {
        errors.push('Kérjük, jelöld meg a nemed!');
    }

    if (errors.length > 0) {
        errorBox.innerHTML = '<strong>Kérjük, javítsd az alábbi hibákat:</strong><br>' + errors.join('<br>');
        errorBox.style.display = 'block';
    } else {
        alert('Az űrlap sikeresen kitöltve és érvényes!');
        this.submit(); 
    }
});