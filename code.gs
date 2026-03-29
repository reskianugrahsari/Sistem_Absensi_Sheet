function doGet() {
  try {
    return HtmlService.createTemplateFromFile('Index')
      .evaluate()
      .setTitle('Sistem Absensi Digital')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  } catch (e) {
    return HtmlService.createHtmlOutput("Gagal memuat halaman: " + e.message);
  }
}

function prosesAbsensi(data) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('Data_Absensi');
    
    if (!sheet) return "Error: Nama Sheet 'Data_Absensi' tidak ditemukan!";

    const waktu = Utilities.formatDate(new Date(), "GMT+7", "dd/MM/yyyy HH:mm:ss");
    
    // Pastikan nama properti (data.nama, data.jabatan, dll) 
    // sama dengan atribut 'name' pada tag <input> di HTML Anda
    sheet.appendRow([
      data.nama || "-", 
      data.jabatan || "-", 
      data.status || "-", 
      waktu, 
      "Terverifikasi Sistem"
    ]);
    
    return "Terima kasih " + (data.nama || "") + ", absensi berhasil tercatat!";
  } catch (err) {
    return "Terjadi kesalahan server: " + err.toString();
  }
}