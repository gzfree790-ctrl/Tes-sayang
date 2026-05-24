# Romantic Love Letter Test

Website love letter romantis untuk deploy ke Vercel.

## Isi fitur
- Opening surat
- Passcode tanggal jadian
- Love letter
- Gallery polaroid
- Pertanyaan hubungan
- Mini game tangkap hati
- Musik background

## Cara deploy ke Vercel
1. Extract ZIP ini.
2. Upload semua file ke repo GitHub.
3. Import repo ke Vercel.
4. Deploy.

## Cara ganti password
Buka file `script.js`, ubah bagian:

```js
const correctCode = "1208";
```

Contoh:
```js
const correctCode = "2705";
```

## Cara masukin lagu
1. Siapkan file lagu format `.mp3`.
2. Rename jadi `song.mp3`.
3. Upload file `song.mp3` ke folder yang sama dengan `index.html`.
4. Deploy ulang.

Catatan: browser biasanya memblokir autoplay murni, jadi musik dimulai setelah user klik tombol pertama.

## Cara ganti foto
Di file `index.html`, cari bagian:

```html
<img src="https://images.unsplash.com/...">
```

Ganti URL itu dengan link foto kamu, atau upload foto ke repo lalu pakai nama file, contoh:

```html
<img src="foto1.jpg">
```
