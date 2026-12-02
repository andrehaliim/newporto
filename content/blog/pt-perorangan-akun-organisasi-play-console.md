---
title: "Bikin PT Perorangan Biar Nggak Perlu Nyari 12 Tester: Ganti Akun Play Console Personal ke Organisasi"
description: "Pengalamanku bikin PT Perorangan, dapet nomor D-U-N-S, NIB, sampai akun Play Console berubah jadi organisasi dan app langsung bisa rilis ke production. Lengkap dengan isian form, biaya, dan jebakannya."
date: "2026-12-01"
slug: "pt-perorangan-akun-organisasi-play-console"
seoTitle: "Ganti Akun Play Console Personal ke Organisasi via PT Perorangan"
seoDescription: "Pengalamanku bikin PT Perorangan, dapat D-U-N-S dan NIB, lalu ganti akun Play Console ke organisasi tanpa 12 tester. Lengkap dengan biaya dan jebakannya."
tags: ["Google Play", "Play Console", "PT Perorangan", "D-U-N-S", "Indie Dev"]
---

Pengen rilis app di Play Store tapi mentok syarat 12 tester? Akunnya udah terlanjur personal pula?

Aku ngalamin persis itu. Dua app-ku, **[Deenly](/projects/deenly)** dan **[Laundryan](/projects/laundryan)**, udah siap rilis, tapi Play Console minta closed testing dulu: minimal 12 tester, 14 hari berturut-turut. Jujur, aku males nyari tester. Jadi aku ambil jalan lain: bikin PT Perorangan, terus ganti akun Play Console-ku dari personal jadi organisasi.

Hasilnya? Dari sertifikat PT terbit sampai akun resmi jadi organisasi cuma **6 hari**, dan dua app-ku langsung bisa rilis ke production tanpa satu tester pun.

Di artikel ini aku tulis semua prosesnya, termasuk isian form, dokumen, biaya, dan jebakan yang aku temuin di jalan.

> Ini pengalaman pribadiku per November 2026, bukan saran hukum atau pajak. Aturan Google dan pemerintah bisa berubah, jadi tetap cek sumber resminya ya.

## Kenapa harus akun organisasi?

Google mewajibkan developer dengan akun pribadi yang dibuat setelah 13 November 2023 buat menjalankan closed testing dengan minimal 12 penguji yang ikut terus-menerus selama setidaknya 14 hari, sebelum bisa ngajuin akses production.

![Ringkasan persyaratan pengujian dari halaman bantuan Google Play](/blog/pt-perorangan-akun-organisasi-play-console/post02_aturan_12_tester.png)

Akun organisasi nggak kena aturan ini. Kabar baiknya:

- Akun personal yang udah ada bisa diganti tipenya jadi organisasi lewat menu **Change account type**.
- Nggak perlu bayar $25 lagi.
- App, package name, dan riwayat rilis tetap ada.

Syaratnya, kamu harus punya badan usaha yang terverifikasi lewat nomor **D-U-N-S**. Buat developer indie di Indonesia, pilihan paling masuk akal adalah **PT Perorangan**: bisa didirikan sendiri, tanpa notaris, dan murah.

## Timeline-ku

| Tanggal | Yang terjadi |
|---|---|
| 12 Nov (Kamis) | Sertifikat PT Perorangan terbit, beli domain, request D-U-N-S lewat Apple |
| 13 Nov (Jumat) | Email konfirmasi dari D&B masuk |
| 16 Nov (Senin) | D&B Indonesia nelpon dan minta dokumen, NIB terbit, dokumen dikirim |
| 17 Nov (Selasa) | Nomor D-U-N-S terbit |
| 18 Nov (Rabu) | Data D-U-N-S kebaca di Play Console, akun jadi organisasi, app rilis |

## Tips sebelum mulai: tanya AI step per step

Semua proses ini aku jalanin sambil nanya AI. Tiap step aku screenshot terus kirim, minta dicek isiannya udah bener atau belum, saking takutnya salah isi 😂 Form AHU, OSS, sampai Play Console itu banyak istilah yang bikin ragu, dan ditemenin AI bikin semuanya jauh lebih tenang.

Satu hal penting: **sensor dulu data pribadi** kayak NIK, NPWP, dan nomor dokumen sebelum kirim screenshot ke mana pun.

## Langkah 1: Bikin PT Perorangan di AHU Online

Buka [elayanan.ahu.go.id](https://elayanan.ahu.go.id/), terus pilih layanan **Perseroan Perorangan**.

Yang perlu kamu tahu:

- PT Perorangan bisa didirikan **satu orang**, khusus usaha mikro dan kecil, dan **nggak perlu notaris**. Cukup isi pernyataan pendirian secara online.
- Biayanya cuma voucher **Rp50.000** (Pendaftaran Pendirian Perseroan Perorangan untuk Usaha Mikro dan Kecil).
- Sertifikat pendaftarannya langsung terbit.
- **NPWP badan ikut terbit otomatis**, nggak perlu ngurus ke kantor pajak.

Tips milih KBLI: pilih beberapa yang relevan buat bisnis app. Aku pilih 58290, 62199, dan 62900. Ternyata nanti di OSS nggak semua KBLI bisa dipakai, jadi lebih aman punya beberapa pilihan.

Simpan baik-baik dokumen hasilnya: **Surat Pernyataan Pendirian**, **Sertifikat/SK Pengesahan AHU**, dan **NPWP badan**. Ketiganya bakal dipakai berkali-kali.

## Langkah 2: Domain, website, dan email

Google bakal minta website organisasi, dan request D-U-N-S lewat Apple wajib pakai email dengan domain perusahaan. Jadi urus ini **sebelum** request D-U-N-S.

Yang aku pakai:

- **Domain .com di Spaceship**: $2,90 tahun pertama (waktu itu pakai kode promo COMPROS, harga normalnya $9,80). Perpanjangan tahun berikutnya sekitar $10,88.
- **Hosting di Vercel**: gratis.
- **Email domain**: pakai email forwarding gratis dari Spaceship, jadi semua email ke domainku diterusin ke Gmail. Nggak perlu langganan apa-apa.

Isi website-nya nggak perlu ribet:

- Info singkat PT. Aku taruh di footer: "Operated by PT ... · Kota ... · contact@..."
- Kontak
- **Privacy policy tiap app atas nama PT**

![Footer website dengan nama PT](/blog/pt-perorangan-akun-organisasi-play-console/post05_footer_website.png)

## Langkah 3: Request nomor D-U-N-S (gratis) lewat Apple

D-U-N-S itu nomor identitas perusahaan dari Dun & Bradstreet (D&B), dan Google pakai nomor ini buat verifikasi organisasi. Kamu bisa request gratis lewat tool milik Apple.

Buka [developer.apple.com/enroll/duns-lookup](https://developer.apple.com/enroll/duns-lookup/), login pakai Apple ID, terus isi:

**Organization Information**

- Region: Indonesia
- Legal Entity Name: **sama persis** kayak di AHU
- Headquarters Address: alamat jalan, kota, provinsi, dan kode pos sesuai AHU
- Phone Number

**Your Contact Information**

- Given Name dan Family Name
- Work Phone Number
- Work Email: **wajib pakai email domain perusahaan**, makanya domain diurus duluan

![Form Organization Information di Apple](/blog/pt-perorangan-akun-organisasi-play-console/post06_apple_form_organisasi.png)

![Form Contact Information di Apple](/blog/pt-perorangan-akun-organisasi-play-console/post06_apple_form_kontak.png)

Kalau hasilnya "Your organization was not found", lanjut submit request ke D&B.

![Hasil lookup: organization not found](/blog/pt-perorangan-akun-organisasi-play-console/post06_apple_not_found.png)

### Setelah submit

Habis submit, nggak ada notifikasi apa-apa dari Apple. Aku sempet deg-degan, takut request-nya nggak masuk 😅 Ternyata besoknya baru ada email konfirmasi dari D&B (donotreply@iresearch.dnb.com) berisi Tracking ID dan Case Number. Simpan email ini.

Beberapa hari kemudian, D&B Indonesia nelpon buat verifikasi data, terus ngirim email minta data umum dan dokumen legal perusahaan.

> ⚠️ **Selama nomor D-U-N-S belum terbit, jangan nyalain auto-reject nomor asing di HP.** Telepon promosi nggak jelas emang banyak, tapi D&B bakal nelpon buat verifikasi sebelum lanjut ke tahap berikutnya. Kalau beberapa kali nggak keangkat, request-nya bisa gagal dan kamu harus ngulang dari awal.

### Dokumen yang diminta D&B

![Email permintaan data dan dokumen dari D&B](/blog/pt-perorangan-akun-organisasi-play-console/post07_email_dnb_minta_dokumen.png)

Di emailnya, D&B minta:

- **Data umum**: nama perusahaan, alamat, website, general email, bidang usaha, telepon kantor, jumlah karyawan, nama direktur, dan sales tahun sebelumnya
- **Dokumen**: akta pendirian, NIB, NPWP, SK Kemenkumham, laporan keuangan, data piutang (AR), surat kuasa (kalau dibantu pihak ketiga), dan foto depan perusahaan

Tenang, PT baru jelas belum punya laporan keuangan atau data piutang. Aku cuma kirim 5 dokumen:

1. Surat Pernyataan Pendirian dan Sertifikat Pendaftaran PT Perorangan
2. SK Pengesahan AHU
3. NPWP badan
4. NIB
5. Foto tampak depan tempat usaha (1 foto cukup)

Di badan email, aku jelasin baik-baik:

- Laporan keuangan belum ada karena perusahaan baru berdiri
- Data piutang belum ada karena belum ada transaksi penjualan
- Sales tahun sebelumnya Rp0 karena perusahaan baru didirikan
- Surat kuasa nggak perlu karena aku sendiri direkturnya
- Belum punya telepon kantor, jadi pakai nomor HP

Kirim balasannya **di thread email yang sama** dari D&B, biar gampang dilacak. Nomor D-U-N-S-ku tetap terbit kok.

Satu lagi: D&B bisa aja nawarin produk berbayar, misalnya paket D-U-N-S Bronze. Buat keperluan Google atau Apple, kamu **nggak perlu beli apa-apa**. Nomor D-U-N-S gratisnya tetap terbit.

NIB-nya sendiri aku urus selagi nunggu D&B. Lanjut ke langkah berikutnya.

## Langkah 4: Daftar NIB di OSS

Buka [oss.go.id](https://oss.go.id). Ini bagian yang paling banyak jebakannya, jadi perhatiin:

1. **Daftar akun sebagai Badan Usaha (PT Perorangan)**, bukan akun pribadi. Aku sempet salah ngisi draft di akun pribadi dan harus bikin akun baru. Pendaftarannya pakai nomor SK AHU.
2. **Lokasi usaha**: aku pakai rumah, dengan kategori darat, lokasi individual, skala mikro, dan KKPR lewat pernyataan mandiri.
3. **Nggak semua KBLI bisa dipakai.** Dari tiga KBLI di AHU, yang ruang lingkupnya cocok cuma 62199. KBLI 58290 cuma nawarin ruang lingkup PPMSE atau penerbitan gim, jadi aku skip.
4. **Omzet tahunan nggak boleh 0.** Isi estimasi kecil yang jujur.
5. **Alamat usaha bukan atas nama sendiri?** Siapin surat izin penggunaan tempat dari pemilik atau ahli waris (pakai meterai), plus KTP pemberi izin dan bukti kepemilikan seperti SPPT PBB.
6. **Persetujuan lingkungan**: kamu bakal diarahkan ke AMDALNET buat penapisan. Buat usaha app skala mikro, hasilnya SPPL.
7. Terakhir, centang pernyataan mandiri K3L dan kesediaan memenuhi standar usaha.

Usaha pengembangan app masuk risiko menengah rendah, jadi NIB dan Sertifikat Standar terbit lewat pernyataan mandiri. **NIB-ku terbit di hari yang sama.**

![Status perizinan berusaha terbit di OSS](/blog/pt-perorangan-akun-organisasi-play-console/post09_oss_nib_terbit.png)

## Langkah 5: Nomor D-U-N-S terbit!

Besoknya pas buka email, ada kabar dari D&B: nomor D-U-N-S PT-ku udah dibuat!! 😭🎉

Cuma 3 hari kerja dari submit request (total 5 hari karena kepotong Sabtu-Minggu), jauh lebih cepet dari yang aku kira. Kalau kamu submit di awal minggu, bisa jadi malah lebih cepet lagi.

![Email D&B: D-U-N-S Number created](/blog/pt-perorangan-akun-organisasi-play-console/post10_email_duns_created.png)

Perhatiin catatan di email itu: datanya butuh **24–48 jam** buat muncul di database lokal D&B, dan **2–3 minggu** buat produk global kayak Google dan Apple.

## Langkah 6: Change account type di Play Console

### Nomor baru nggak langsung kebaca

Di hari nomornya terbit, aku langsung coba masukin di Play Console. Hasilnya: *"Your D-U-N-S number matched a listing for 0"*, nama dan alamatnya cuma kebaca "0" 😩 Lookup di Apple juga masih "not found".

Jangan panik dan **jangan request nomor baru**. Itu cuma tanda datanya belum nyebar. Untungnya, besoknya aku iseng coba lagi, eh nama dan alamat PT-ku udah muncul lengkap 😭🙏

![Sebelum: data D-U-N-S kebaca 0](/blog/pt-perorangan-akun-organisasi-play-console/post11_before_duns_0.png)

![Sesudah: nama dan alamat PT muncul](/blog/pt-perorangan-akun-organisasi-play-console/post11_after_duns_muncul.png)

### Alurnya

Buka **Developer account → Change account type**, terus:

1. **Payments profile**: bikin payments profile organisasi pakai nomor D-U-N-S. Nama dan alamat PT keisi otomatis dari data D&B, jangan diubah.
2. **Info organisasi**: tipe "A company or business", ukuran organisasi pilih yang paling kecil, nomor telepon organisasi (format +62...), dan website.
3. **Nomor kontak**: privat, buat Google ngehubungin kamu. Verifikasinya nanti setelah identitas terverifikasi.
4. **Detail developer publik**: nomor telepon dan email yang tampil di Google Play. Dua-duanya diverifikasi pakai kode.
5. **Dokumen organisasi**: Google minta salah satu dari company registration certificate, articles of association, company deed, business license, atau tax registration certificate. Aku cuma upload **SK AHU**.
6. Statusnya berubah jadi "Organization: Submitted" dan "Authorized representative: In review".
7. Beberapa jam kemudian, payments profile-ku terverifikasi. Tinggal klik **Link profile**, terus confirm.

Verifikasinya kelar di hari yang sama 🤯

![Form info organisasi](/blog/pt-perorangan-akun-organisasi-play-console/post12_info_organisasi.png)

![Google minta dokumen registrasi organisasi](/blog/pt-perorangan-akun-organisasi-play-console/post12_upload_dokumen.png)

![Dokumen terkirim, tinggal nunggu review](/blog/pt-perorangan-akun-organisasi-play-console/post12_submitted.png)

### Data yang bakal tampil publik

Sebelum confirm, Google minta persetujuan buat nampilin **nama PT, alamat, nomor telepon, dan email** di profil developer. Jadi:

- Kalau alamat usahanya rumah, alamat itu bakal kelihatan di halaman app.
- Kalau nggak mau nomor pribadi kelihatan, siapin nomor khusus bisnis.

![Konfirmasi detail developer publik](/blog/pt-perorangan-akun-organisasi-play-console/post12_konfirmasi_detail_publik.png)

## Langkah 7: Rilis ke production

Begitu akun resmi jadi Organization, aku langsung buka dashboard app.

![Akun resmi jadi Organization](/blog/pt-perorangan-akun-organisasi-play-console/post01_akun_organization.png)

Awalnya masih muncul syarat "0 tester selama 0 hari" 🤣 Habis refresh, kartu "Apply for production" langsung hilang dan ganti jadi "Create and publish a release".

![Syarat berubah jadi 0 tester selama 0 hari](/blog/pt-perorangan-akun-organisasi-play-console/post13_dashboard_0_tester.png)

![Dashboard berubah jadi Create and publish a release](/blog/pt-perorangan-akun-organisasi-play-console/post13_create_release.png)

Tinggal:

1. Pilih negara dan wilayah
2. Bikin release baru di track Production, atau promote dari closed testing
3. Isi release notes
4. Kirim ke Google buat review

Deenly dan Laundryan, dua app-ku, live tanggal 18 November tanpa nyari tester sama sekali 🎉

![Deenly dan Laundryan di track Production](/blog/pt-perorangan-akun-organisasi-play-console/post13_playconsole_production.png)

## Total biaya

| Item | Biaya |
|---|---|
| Voucher PT Perorangan (AHU) | Rp50.000 |
| Meterai | Rp10.000 |
| Scan & print | Rp3.000 |
| Domain .com tahun pertama (promo) | Rp53.400 |
| **Total** | **Rp116.400** |

Akun Play Console $25 (±Rp462.595) udah kebayar dari awal waktu bikin akun personal. Ganti ke organisasi gratis.

**Yang gratis:** NPWP badan, NIB, Sertifikat Standar, SPPL, nomor D-U-N-S, hosting Vercel, dan email forwarding.

**Biaya rutin:** perpanjangan domain sekitar $10,88 per tahun.

## Kewajiban setelah punya PT

Punya PT berarti ada kewajiban rutin, walaupun usahanya masih kecil:

- **SPT Tahunan PPh Badan** paling lambat 30 April tiap tahun, walaupun nihil.
- **Laporan keuangan tahunan** diunggah ke AHU.
- **Kewajiban dari Sertifikat Standar di OSS.** Buat KBLI-ku: laporan data industri tiap 6 bulan, plus punya SOP keamanan data dan sistem elektronik, sertifikat kompetensi SDM, dan dokumen struktur organisasi.
- Jaga **nama dan alamat tetap sama** di AHU, OSS, D&B, dan Play Console. Kalau pindah alamat, update juga di D&B.

## FAQ

### Nomor D-U-N-S ada masa aktifnya? Harus renewal tiap tahun?

Nggak. Nomornya permanen dan gratis. Yang diperpanjang tiap tahun itu produk berbayar D&B atau keanggotaan Apple Developer Program, bukan nomor D-U-N-S-nya.

### App di akun personal hilang nggak setelah ganti ke organisasi?

Nggak. Package name, track testing, dan riwayat rilis tetap ada.

### Harus bayar $25 lagi?

Nggak. Ganti tipe akun gratis.

### Perlu notaris buat PT Perorangan?

Nggak. Cukup pernyataan pendirian online di AHU.

### Perlu rekening bank atas nama PT?

Aku belum bikin karena app-ku masih gratis, tanpa iklan dan in-app purchase. Rekening PT baru perlu kalau mau monetisasi.

### Boleh pakai alamat rumah?

Boleh. Kalau rumahnya bukan atas namamu, siapin surat izin dari pemilik atau ahli waris. Inget, alamat ini bakal tampil publik di Google Play.

## Penutup

Kalau kamu lagi di posisi yang sama, mentok syarat 12 tester dan akunnya udah terlanjur personal, jalan ini bisa jadi pilihan. Prosesnya ternyata nggak seribet yang aku bayangin, dan biayanya jauh lebih murah dari perkiraan.

Ada pertanyaan? Kirim aja email ke [contact@andrehaliim.com](mailto:contact@andrehaliim.com).
