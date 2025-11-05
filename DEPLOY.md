# 🚀 Studio LeFlow - Deployment Vodič

Ovaj vodič pokriva sve opcije za deploy Studio LeFlow website-a.

## 📋 Pre deployovanja

Proveri da li imaš:
- ✅ Resend API ključ ([resend.com](https://resend.com))
- ✅ Projekat na GitHub-u (ili drugi Git provider)
- ✅ Environment varijable pripremljene

## Opcija 1: Render (Preporučeno) ⭐

**Cena**: $7/mesec | **Setup vreme**: 5 minuta

### Zašto Render?
- ✅ Besplatan PostgreSQL (500MB)
- ✅ Automatski HTTPS
- ✅ Deploy sa GitHub-a jednim klikom
- ✅ Besplatno testiranje
- ✅ Ne gasi se (24/7 uptime)

### Step-by-Step:

#### 1. Kreiraj Render nalog
Idi na [render.com](https://render.com) i registruj se (može sa GitHub nalogom).

#### 2. Kreiraj Web Service
1. Klikni **"New +"** → **"Web Service"**
2. Poveži svoj GitHub repository
3. Izaberi `studio-leflow` repo

#### 3. Konfiguracija

**Osnovne postavke:**
- **Name**: `studio-leflow` (ili bilo koje ime)
- **Region**: Frankfurt (najbliži Srbiji)
- **Branch**: `main`
- **Root Directory**: ostavi prazno
- **Runtime**: `Node`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `node dist/index.js`

**Instance Type:**
- Izaberi **Starter** ($7/month)

#### 4. Environment Variables

U "Environment" sekciji, dodaj:

```
RESEND_API_KEY=tvoj_resend_api_key
SESSION_SECRET=generisi_random_string_ovde
NODE_ENV=production
```

**Kako generisati SESSION_SECRET:**
```bash
# U terminalu:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

#### 5. Deploy

Klikni **"Create Web Service"** i čekaj 3-5 minuta.

Tvoj sajt će biti dostupan na: `https://studio-leflow.onrender.com`

#### 6. (Opciono) Dodaj PostgreSQL bazu

Ako želiš da prebaciš sa in-memory na pravu bazu:

1. U Render dashboard-u: **"New +"** → **"PostgreSQL"**
2. Name: `studio-leflow-db`
3. Region: Frankfurt
4. Plan: **Free** (500MB)
5. Nakon kreiranja, kopiraj **Internal Database URL**
6. Dodaj u Web Service environment variables:
   ```
   DATABASE_URL=internal_database_url_ovde
   ```

---

## Opcija 2: Railway 🚂

**Cena**: ~$5-8/mesec (pay-as-you-go) | **Setup vreme**: 3 minuta

### Zašto Railway?
- ✅ Najlakši setup (4 klika)
- ✅ $5 besplatnih kredita
- ✅ PostgreSQL uključen
- ✅ Plaćaš samo ono što koristiš
- ⚠️ Može biti skuplje sa puno saobraćaja

### Step-by-Step:

#### 1. Kreiraj Railway nalog
Idi na [railway.app](https://railway.app) i uloguj se sa GitHub-om.

#### 2. Deploy projekat
1. Klikni **"New Project"**
2. Izaberi **"Deploy from GitHub repo"**
3. Izaberi `studio-leflow` repository
4. Railway automatski detektuje Node.js projekat ✅

#### 3. Dodaj Environment Variables
1. Klikni na tvoj servis
2. Idi na **"Variables"** tab
3. Dodaj:
   ```
   RESEND_API_KEY=tvoj_api_key
   SESSION_SECRET=random_string
   NODE_ENV=production
   ```

#### 4. (Opciono) Dodaj PostgreSQL
1. Klikni **"New"** → **"Database"** → **"Add PostgreSQL"**
2. Railway automatski kreira `DATABASE_URL` varijablu ✅

#### 5. Gotovo!
Tvoj sajt je live na: `https://studio-leflow-production.up.railway.app`

---

## Opcija 3: DigitalOcean App Platform 🌊

**Cena**: $5/mesec + $7 za bazu | **Setup vreme**: 10 minuta

### Zašto DigitalOcean?
- ✅ Vrlo stabilan i brz
- ✅ Poznata kompanija
- ✅ Dobar support
- ⚠️ Malo teži setup

### Step-by-Step:

#### 1. Kreiraj DigitalOcean nalog
Registruj se na [digitalocean.com](https://www.digitalocean.com/products/app-platform)

#### 2. Kreiraj App
1. Idi na **"Apps"** → **"Create App"**
2. Izaberi **GitHub** kao source
3. Authorize DigitalOcean i izaberi repo

#### 3. Konfiguracija
**Build settings:**
- **Build Command**: `npm install && npm run build`
- **Run Command**: `node dist/index.js`

**Environment Variables:**
```
RESEND_API_KEY=tvoj_key
SESSION_SECRET=random_string
NODE_ENV=production
```

#### 4. Izaberi Plan
- **Basic** ($5/month) - 512MB RAM

#### 5. Launch
Klikni **"Launch App"** i čekaj nekoliko minuta.

---

## Opcija 4: Vercel (Besplatno za hobby) 🎁

**Cena**: Besplatno | **Setup vreme**: 2 minuta

### ⚠️ Napomena
Vercel je odličan za frontend, ali ima **limitacije za backend**:
- Serverless functions imaju 10s timeout
- Nije idealno za Express.js aplikacije

**Preporuka**: Koristi Vercel samo ako prebacuješ backend na Render ili Railway.

### Setup:
1. [vercel.com](https://vercel.com) → Import GitHub repo
2. Dodaj environment variables
3. Deploy!

---

## Custom Domen 🌐

Nakon što deploy-uješ sajt, možeš dodati svoj domen (npr. `studioleflow.rs`):

### Na Render:
1. Web Service → **"Settings"** → **"Custom Domain"**
2. Dodaj svoj domen
3. Ažuriraj DNS zapise kod tvog domain providera

### Na Railway:
1. Service Settings → **"Domains"**
2. Klikni **"Custom Domain"**
3. Prati uputstva za DNS

### Na DigitalOcean:
1. App Settings → **"Domains"**
2. Dodaj domen i konfiguriši DNS

---

## 🔍 Monitoring & Troubleshooting

### Provera logova:

**Render:**
- Dashboard → Web Service → **"Logs"** tab

**Railway:**
- Service → **"Deployments"** → Klikni na deployment

**DigitalOcean:**
- App → **"Runtime Logs"**

### Česte greške:

#### Email ne radi
✅ Proveri da li je `RESEND_API_KEY` pravilno postavljen
✅ Proveri Resend dashboard da vidiš status emailova

#### 502 Bad Gateway
✅ Proveri da li je `NODE_ENV=production`
✅ Proveri da li je build command ispravan

#### App se ne pokreće
✅ Proveri logove za greške
✅ Proveri da li su sve zavisnosti instalirane
✅ Proveri start command: `node dist/index.js`

---

## 💰 Preporuka za najbolji odnos cene i kvaliteta

| Scenario | Preporuka |
|----------|-----------|
| **Početak, malo posetilaca** | Railway (~$5) |
| **Stabilna proizvodnja** | Render ($7) ⭐ |
| **Maksimalna brzina** | DigitalOcean ($5) |
| **Besplatno testiranje** | Render free tier |

---

## 📞 Pomoć

Ako imaš problema sa deploy-ovanjem:
1. Proveri logove na platformi
2. Proveri da li su environment variables pravilno postavljeni
3. Proveri da li build i start commands rade lokalno

---

**Srećan deploy!** 🚀
