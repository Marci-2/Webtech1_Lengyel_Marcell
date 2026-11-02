document.getElementById('personForm').addEventListener('submit', function(event) {
    event.preventDefault();

    let isValid = true;

    function validateField(input, errorElem, condition) {
        if (condition) {
            input.classList.remove('input-error');
            errorElem.style.display = 'none';
        } else {
            input.classList.add('input-error');
            errorElem.style.display = 'block';
            isValid = false;
        }
    }

    const nev = document.getElementById('nev');
    const nevError = document.getElementById('nevError');
    validateField(nev, nevError, nev.value.trim().length >= 10);

    const szulDatum = document.getElementById('szulDatum');
    const szulDatumError = document.getElementById('szulDatumError');
    validateField(szulDatum, szulDatumError, szulDatum.value.trim() !== '');

    const anyjaNeve = document.getElementById('anyjaNeve');
    const anyjaNeveError = document.getElementById('anyjaNeveError');
    validateField(anyjaNeve, anyjaNeveError, anyjaNeve.value.trim().length >= 10);

    const taj = document.getElementById('taj');
    const tajError = document.getElementById('tajError');
    const tajRegex = /^\d{8}$/;
    validateField(taj, tajError, tajRegex.test(taj.value.trim()));

    const nem = document.getElementById('nem');
    const nemError = document.getElementById('nemError');
    validateField(nem, nemError, nem.value !== '');

    const irsz = document.getElementById('irsz');
    const irszError = document.getElementById('irszError');
    const irszRegex = /^\d{4}$/;
    validateField(irsz, irszError, irszRegex.test(irsz.value.trim()));

    const telepules = document.getElementById('telepules');
    const telepulesError = document.getElementById('telepulesError');
    validateField(telepules, telepulesError, telepules.value.trim().length >= 2);

    const utca = document.getElementById('utca');
    const utcaError = document.getElementById('utcaError');
    validateField(utca, utcaError, utca.value.trim().length >= 2);

    const hazszam = document.getElementById('hazszam');
    const hazszamError = document.getElementById('hazszamError');
    const hazszamVal = Number(hazszam.value);
    validateField(hazszam, hazszamError, hazszam.value.trim() !== '' && !isNaN(hazszamVal) && hazszamVal >= 1);

    if (isValid) {
        alert('Minden adat helyes és kitöltve!');
    }
});