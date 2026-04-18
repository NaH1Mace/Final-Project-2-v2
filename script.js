
// validateForm implements

/* validateForm - simple, well-commented validation for signup.html
Sections: personal info | account details | topic questions*/
function validateForm() {
    // clear previous messages
    const errors = [
        'errFullName','errBirthdate','errSex','errEmail','errUsername',
        'errPassword','errConfirm','errProgram','errVol','errFreq','successMessage'
    ];
    for (let i = 0; i < errors.length; i++) {
        const el = document.getElementById(errors[i]);
        if (el) el.innerHTML = '';
    }

    let isValid = true; // will be set false on any failure

    /*  Personal information  */
    // Full name
    const fullName = document.getElementById('fullName').value.trim();
    if (fullName.length < 2) {
        document.getElementById('errFullName').innerHTML = 'Enter your name (2+ letters).';
        isValid = false;
    }

    // Birthdate and age check (13+)
    const birth = document.getElementById('birthdate').value;
    if (!birth) {
        document.getElementById('errBirthdate').innerHTML = 'Pick your birthdate.';
        isValid = false;
    } else {
        const bd = new Date(birth);
        const today = new Date();
        let age = today.getFullYear() - bd.getFullYear();
        const m = today.getMonth() - bd.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < bd.getDate())) age--;
        if (age < 13) {
            document.getElementById('errBirthdate').innerHTML = 'You must be 13 or older.';
            isValid = false;
        }
    }

    // Sex radio choices: loop to check selection
    const sex = document.getElementsByName('sex');
    let sexOK = false;
    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) { sexOK = true; break; }
    }
    if (!sexOK) { document.getElementById('errSex').innerHTML = 'Choose your sex.'; isValid = false; }

    /*  Account details  */
    // Email format: simple @ and dot check
    const email = document.getElementById('email').value.trim();
    if (email.length === 0) {
        document.getElementById('errEmail').innerHTML = 'Enter your email.'; isValid = false;
    } else {
        const at = email.indexOf('@');
        const dot = email.indexOf('.', at + 2);
        if (at < 1 || dot === -1) { document.getElementById('errEmail').innerHTML = 'Email must include @ and a domain.'; isValid = false; }
    }

    // Username: 8-20 letters or digits
    const username = document.getElementById('username').value.trim();
    if (!/^[A-Za-z0-9]{8,20}$/.test(username)) {
        document.getElementById('errUsername').innerHTML = 'Username: 8-20 letters or numbers only.'; isValid = false;
    }

    // Password: length and character checks
    const password = document.getElementById('password').value;
    if (password.length < 10) { document.getElementById('errPassword').innerHTML = 'Password must be 10+ characters.'; isValid = false; }
    else {
        if (!/[A-Z]/.test(password)) { document.getElementById('errPassword').innerHTML += ' Add an uppercase.'; isValid = false; }
        if (!/[a-z]/.test(password)) { document.getElementById('errPassword').innerHTML += ' Add a lowercase.'; isValid = false; }
        if (!/[0-9]/.test(password)) { document.getElementById('errPassword').innerHTML += ' Add a digit.'; isValid = false; }
    }

    // Confirm password
    const confirm = document.getElementById('confirmPassword').value;
    if (confirm !== password) { document.getElementById('errConfirm').innerHTML = 'Passwords do not match.'; isValid = false; }

    /*  Topic questions  */
    // Dropdown must not be default
    const program = document.getElementById('programSelect').value;
    if (program === '') { document.getElementById('errProgram').innerHTML = 'Pick a program.'; isValid = false; }

    // Checkbox group must have at least one checked
    const vols = document.getElementsByName('volOptions'); let volOK = false;
    for (let i = 0; i < vols.length; i++) { if (vols[i].checked) { volOK = true; break; } }
    if (!volOK) { document.getElementById('errVol').innerHTML = 'Select at least one option.'; isValid = false; }

    // Frequency radio
    const freq = document.getElementsByName('freq'); let freqOK = false;
    for (let i = 0; i < freq.length; i++) { if (freq[i].checked) { freqOK = true; break; } }
    if (!freqOK) { document.getElementById('errFreq').innerHTML = 'Choose how often you join activities.'; isValid = false; }

    // Show success message if everything passed
    if (isValid) {
        document.getElementById('successMessage').innerHTML = 'Thanks! Your signup is complete.';
    }

    // update footer year
    const y = document.getElementById('yearSignup'); if (y) y.textContent = new Date().getFullYear();

    return isValid;
}

// expose for inline onsubmit
window.validateForm = validateForm;
