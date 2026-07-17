// ================================================
// GACOR AUTH SYSTEM
// localStorage dipakai sebagai "database" sederhana
// gacorUsers   -> daftar semua akun terdaftar
// gacorSession -> username yang lagi login sekarang
// ================================================

function getUsers() {
    return JSON.parse(localStorage.getItem('gacorUsers')) || [];
}

function saveUsers(users) {
    localStorage.setItem('gacorUsers', JSON.stringify(users));
}

function daftarAkun(username, password, avatar) {
    username = username.trim();
    if (username === "" || password.trim() === "") {
        alert("Username dan password wajib diisi gann!");
        return false;
    }
    let users = getUsers();
    let sudahAda = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (sudahAda) {
        alert("Waduh, username '" + username + "' udah dipake gann. Coba nama lain!");
        return false;
    }
    if (avatar.trim() === "") {
        avatar = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150";
    }
    users.push({ username: username, password: password, avatar: avatar });
    saveUsers(users);
    localStorage.setItem('gacorSession', username);
    return true;
}

function loginAkun(username, password) {
    username = username.trim();
    let users = getUsers();
    let user = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
    if (!user) {
        alert("Username atau password salah gann, coba cek lagi ya!");
        return false;
    }
    localStorage.setItem('gacorSession', user.username);
    return true;
}

function logoutAkun() {
    if (confirm("Yakin ingin keluar akun gann?")) {
        localStorage.removeItem('gacorSession');
        cekSessionLogin();
    }
}

function getUserAktif() {
    let username = localStorage.getItem('gacorSession');
    if (!username) return null;
    let users = getUsers();
    return users.find(u => u.username === username) || null;
}

function cekSessionLogin() {
    var authSection = document.getElementById('authSection');
    if (!authSection) return;
    var user = getUserAktif();
    if (user) {
        authSection.innerHTML =
            '<div class="user-profile-box">' +
            '<img src="' + user.avatar + '" class="avatar-img" alt="Avatar">' +
            '<span class="username-text" title="' + user.username + '">' + user.username + '</span>' +
            '<button class="btn-logout" onclick="logoutAkun()">Keluar</button>' +
            '</div>';
    } else {
        authSection.innerHTML = '<button class="btn-login" onclick="bukaModalLogin()">Masuk gann</button>';
    }
}

function bukaModalLogin() {
    document.getElementById('loginModal').style.display = 'flex';
    tampilkanTabLogin();
}

function tutupModalLogin() {
    document.getElementById('loginModal').style.display = 'none';
}

function tampilkanTabLogin() {
    document.getElementById('formLoginBox').style.display = 'block';
    document.getElementById('formDaftarBox').style.display = 'none';
    document.getElementById('tabLogin').classList.add('tab-active');
    document.getElementById('tabDaftar').classList.remove('tab-active');
}

function tampilkanTabDaftar() {
    document.getElementById('formLoginBox').style.display = 'none';
    document.getElementById('formDaftarBox').style.display = 'block';
    document.getElementById('tabLogin').classList.remove('tab-active');
    document.getElementById('tabDaftar').classList.add('tab-active');
}

function prosesLoginForm() {
    var u = document.getElementById('loginUser').value;
    var p = document.getElementById('loginPass').value;
    if (loginAkun(u, p)) {
        tutupModalLogin();
        cekSessionLogin();
        alert("Selamat datang kembali, " + u + "! 🚀");
    }
}

function prosesDaftarForm() {
    var u = document.getElementById('daftarUser').value;
    var p = document.getElementById('daftarPass').value;
    var a = document.getElementById('daftarAvatar').value;
    if (daftarAkun(u, p, a)) {
        tutupModalLogin();
        cekSessionLogin();
        alert("Akun berhasil dibuat, selamat datang " + u + "! 🎉");
    }
}