function pilihPaket(namaPaket) {

    const layanan = document.getElementById("layanan");

    if (!layanan) {
        console.log("Dropdown layanan tidak ditemukan");
        return;
    }

    // Set value langsung — lebih andal daripada loop selectedIndex
    layanan.value = namaPaket;

    // Fallback: jika value tidak cocok, cari manual via loop
    if (layanan.value !== namaPaket) {
        for (let i = 0; i < layanan.options.length; i++) {
            if (layanan.options[i].value === namaPaket) {
                layanan.selectedIndex = i;
                break;
            }
        }
    }

    // Efek highlight DULU, baru scroll — agar animasi terlihat saat tiba di form
    layanan.style.border = "2px solid #0062ff";
    layanan.style.boxShadow = "0 0 10px rgba(0,98,255,.3)";

    setTimeout(() => {
        layanan.style.border = "1px solid #cbd5e1";
        layanan.style.boxShadow = "none";
    }, 2500);

    // Scroll ke section #order setelah highlight diterapkan
    setTimeout(() => {
        document.getElementById("order").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 50);
}

function setMetode(el, val) {
    document.querySelectorAll('.pay-item').forEach(i => i.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('metode').value = val;
}

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("laundryForm");

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const nama = document.getElementById("nama").value;
        const layanan = document.getElementById("layanan").value;
        const aroma = document.getElementById("aroma").value;
        const alamat = document.getElementById("alamat").value;
        const metode = document.getElementById("metode").value;

        if(layanan === ""){
            alert("Silakan pilih paket terlebih dahulu");
            return;
        }

        const pesan =
`🧺 PESANAN BARU NONA LAUNDRY

👤 Nama : ${nama}
📦 Paket : ${layanan}
🌸 Aroma : ${aroma}
🏠 Alamat : ${alamat}
💳 Pembayaran : ${metode}`;

        window.open(
            "https://wa.me/6285853332509?text=" +
            encodeURIComponent(pesan),
            "_blank"
        );
    });

});