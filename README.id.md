# greybox

Dua belas skill Claude Code untuk game, adegan 3D, dan benda interaktif lainnya.

[Website](https://greybox.nodezio.com/?lang=id) · [English](README.md)

Di pembuatan game, greybox artinya level dari kotak abu-abu polos yang dimainkan dan dibenerin dulu sebelum dipercantik. Skill ini bikin Claude kerja dengan cara itu: bisa dimainkan dulu, enak dulu, baru dihias, dan hiasannya harus punya alasan.

## Daftar skill

| Skill | Gunanya | Coba bilang |
| --- | --- | --- |
| [build-game](skills/build-game/SKILL.md) | Merancang dan membuat game yang bisa dimainkan: satu putaran utuh dulu, tampilan belakangan. Ada panduan 17 genre dan 6 engine. | "Bikin game Phaser kecil tentang masinis trem sif malam." |
| [game-feel](skills/game-feel/SKILL.md) | Menyetel lompatan, setir, pukulan, getaran, dan kamera, lengkap dengan angka awalnya. | "Lompatannya melayang. Benerin tanpa nambah efek." |
| [character-motion](skills/character-motion/SKILL.md) | Bikin langkah, sayap, ekor, dan kain terasa punya berat. | "Maskotku jalannya kaku kayak robot." |
| [touch-interactions](skills/touch-interactions/SKILL.md) | Bikin geser, tahan, tarik, dan cubit yang enak dipakai jari. | "Kartunya digeser malah ikut scroll." |
| [visual-vocabulary](skills/visual-vocabulary/SKILL.md) | Mengubah "bikin lebih keren" jadi istilah pasti untuk cahaya, kamera, gaya, dan material. | "Bikin adegan ini lebih sinematik." |
| [effect-stack](skills/effect-stack/SKILL.md) | Menambah efek satu per satu, berurutan, masing-masing punya tombol dan alasan. | "Tambahin hujan dan aspal basah di jalannya." |
| [build-3d-scene](skills/build-3d-scene/SKILL.md) | Bikin barang terbelah, miniatur, dan etalase 3D dari ide atau foto. | "Tunjukin cara kerja rice cooker tuas, dibelah dua." |
| [procedural-world](skills/procedural-world/SKILL.md) | Membuat kota, hutan, dan level otomatis yang kelihatan ditata orang. | "Bikin deretan ruko yang beda-beda." |
| [name-that-effect](skills/name-that-effect/SKILL.md) | Menyebut teknik di sebuah screenshot dan menandai mana yang tebakan. | "Ini efeknya apa? Terapin di adeganku." |
| [make-it-smooth](skills/make-it-smooth/SKILL.md) | Mencari sumber lambat dan melancarkannya tanpa mengubah tampilan. | "Patah-patah di HP-ku." |
| [audit-game](skills/audit-game/SKILL.md) | Menilai game dengan bukti. Ada katalog 40 ciri slop dan pemindai kode. | "Game ini kelihatan buatan AI nggak?" |
| [fresh-eyes](skills/fresh-eyes/SKILL.md) | Minta pendapat kedua dari nol, lalu mengecek tiap catatan sebelum dibenerin. | "Nilai ini kayak orang yang baru pertama lihat." |

Skill terpakai sendiri saat dibutuhkan. Masing-masing juga bisa jalan sendiri, jadi boleh salin yang kamu mau saja.

## Pasang

Di dalam Claude Code:

```text
/plugin marketplace add nodezio-hq/greybox
/plugin install greybox@greybox
```

## Tiga tes yang dipakai semua skill

- **Tukar:** kalau bisa dipindah ke proyek lain tanpa diubah, itu cuma bawaan, bukan keputusan.
- **Bisu:** kalau efeknya dimatikan, masih menarik nggak?
- **Bukti:** sudah dilihat jalan belum? Kalau belum, Claude harus bilang.

Skill-nya ditulis dalam bahasa Inggris, tapi kamu bisa minta apa pun ke Claude dalam bahasa Indonesia.

## Batasan

Yang sudah dites baru pemindai kode dan pemasangannya. Pengaruhnya ke hasil game jadi belum diukur.

## Lisensi

[MIT](LICENSE)
