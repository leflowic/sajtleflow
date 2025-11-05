# 📤 Kako uploadovati Studio LeFlow na GitHub

## Metod 1: Download ZIP + Upload na GitHub (Najlakši) 🎯

### Korak 1: Preuzmi kod
1. U Replit-u, klikni na **tri tačkice (...)** pored imena projekta (gore levo)
2. Izaberi **"Download as ZIP"**
3. Sačuvaj ZIP fajl na računar
4. Raspakuj ZIP fajl

### Korak 2: Kreiraj GitHub repository
1. Idi na [github.com](https://github.com)
2. Klikni na **"New"** ili **"+"** → **"New repository"**
3. Popuni:
   - **Repository name**: `studio-leflow`
   - **Description**: `Professional music production studio website`
   - **Visibility**: Private (ili Public ako želiš)
   - ❌ **NE čekiraj** "Initialize this repository with README" (već imaš README)
4. Klikni **"Create repository"**

### Korak 3: Upload fajlove
GitHub će ti pokazati nekoliko opcija. Biraš **"uploading an existing file"**:

1. Klikni na **"uploading an existing file"**
2. Prevuci sve fajlove iz raspakovane ZIP folder-a
3. Napišu commit message: `Initial commit - Studio LeFlow website`
4. Klikni **"Commit changes"**

### ✅ Gotovo! Tvoj kod je sada na GitHub-u!

---

## Metod 2: Git Command Line (Za naprednije) 💻

Ako imaš Git instaliran na računaru:

### Korak 1: Raspakuj ZIP
```bash
unzip studio-leflow.zip
cd studio-leflow
```

### Korak 2: Inicijalizuj Git
```bash
git init
git add .
git commit -m "Initial commit - Studio LeFlow website"
```

### Korak 3: Poveži sa GitHub-om
Nakon što kreiraš prazan repo na GitHub-u, kopiraj URL i:

```bash
git remote add origin https://github.com/tvoje-korisnicko-ime/studio-leflow.git
git branch -M main
git push -u origin main
```

---

## ⚠️ Važne napomene pre upload-a

### 1. **Ne upload-uj secrets!**
Proveri da `.gitignore` uključuje:
```
.env
.env.local
node_modules/
```
✅ Ovo je već konfigurisano u projektu!

### 2. **Environment varijable**
`.env` fajl **NIKADA** ne sme na GitHub!
- Samo `.env.example` ide na GitHub (bez pravih vrednosti)
- Prave API ključeve čuvaš lokalno ili na hosting platformi

### 3. **Proveri da su slike uključene**
```
attached_assets/generated_images/
```
✅ Ovo će biti automatski uključeno ako koristiš ZIP download.

---

## 🚀 Šta posle GitHub upload-a?

### Opcija 1: Deploy sa GitHub-a na Render
1. Idi na [render.com](https://render.com)
2. **"New +"** → **"Web Service"**
3. Poveži GitHub nalog
4. Izaberi `studio-leflow` repository
5. Konfiguriši (vidi [DEPLOY.md](./DEPLOY.md))
6. Deploy! 🎉

### Opcija 2: Deploy na Railway
1. Idi na [railway.app](https://railway.app)
2. **"New Project"** → **"Deploy from GitHub"**
3. Izaberi `studio-leflow`
4. Dodaj environment variables
5. Gotovo! 🚂

### Opcija 3: Deploy na DigitalOcean
1. Idi na [digitalocean.com](https://www.digitalocean.com/products/app-platform)
2. **"Create App"** → Izaberi GitHub
3. Izaberi `studio-leflow`
4. Konfiguriši i deploy! 🌊

**Detaljne deploy instrukcije**: Pogledaj [DEPLOY.md](./DEPLOY.md)

---

## 📋 Checklist pre upload-a

- [ ] `.gitignore` fajl postoji i uključuje `.env` i `node_modules/`
- [ ] `.env.example` postoji (sa template vrednostima, ne pravim ključevima)
- [ ] `README.md` postoji i dokumentovan
- [ ] Sve slike su u `attached_assets/` folderu
- [ ] `package.json` ima pravilne scripts
- [ ] Nemaš `.env` fajl sa pravim API ključevima u ZIP-u

✅ Ako si download-ovao projekat sa Replit-a, sve ovo je već urađeno!

---

## ❓ Česta pitanja

### Da li treba da uključim `node_modules/`?
**NE!** `.gitignore` već isključuje `node_modules/`. Ko god klonira repo, pokreće `npm install` da instalira zavisnosti.

### Šta ako sam upload-ovao `.env` slučajno?
1. Obriši ga iz repo-a
2. Odmah promeni sve API ključeve koji su bili u tom fajlu!
3. GitHub history čuva fajl čak i ako ga obrišeš - zato ODMAH promeni ključeve

### Mogu li da imam privatni repo?
Da! To je čak preporučeno ako ne želiš da tvoj kod bude javan.

### Kako da update-ujem kod kasnije?
Ako koristiš Git command line:
```bash
git add .
git commit -m "Opis izmena"
git push
```

Ako koristiš GitHub web interface - jednostavno upload-uješ nove verzije fajlova.

---

**Gotov si! Tvoj kod je sada bezbe-dno sačuvan na GitHub-u.** 🎉

Sledeći korak: Deploy na Render/Railway/DigitalOcean (vidi [DEPLOY.md](./DEPLOY.md))
