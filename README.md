# 🎓 Ingyenes, önéletrajzba illő képzések — dashboard

Kurátorált, szűrhető gyűjtemény **353 minőségi ingyenes online képzésről** 37 kategóriában:
AI & ML · Web & app fejlesztés · Üzlet, piac & kereskedelem · Adat & analitika ·
Crypto/Web3 · Pénzügy & tőzsde · Gazdaság · GIS & térképészet · Számítógépes látás ·
Kiberbiztonság · Felhő & IT · Marketing · Programozás · Munka-szimuláció · Alapok & platformok ·
Projektmenedzsment · Menedzsment & Vezetés · Fotózás · Grafika & Képszerkesztés ·
Hang & Podcast · Videó & Tartalomgyártás · Webshop & E-kereskedelem · Git & GitHub ·
Linux & Rendszergazda · Hálózatok · DevOps & Automatizálás · CI/CD & Pipeline ·
Konténer & Kubernetes · Monitoring & Observability ·
**ERP & Vállalatirányítás · CRM & Ügyfélkapcsolat · Logisztika & Ellátási lánc · HR & Toborzás ·
Könyvelés & Kontrolling · Vállalati mutatók & BI · Nonprofit & Civil szektor · Eseményszervezés**.

Minden tétel **2026 júniusi státusz** szerint ellenőrizve (mi ingyenes, mi ad valódi/verifikálható tanúsítványt).
A hét kreatív/üzleti kategória (projektmenedzsment, menedzsment/vezetés, fotózás, grafika, hang, videó, webshop)
**2026 júliusában** került hozzá. Ekkor futott le az első teljes linkellenőrzés is: mind a 235 egyedi URL ellenőrizve, 0 db 404.

## 🛠 DevOps-vonal (2026. július 21.)

Hat új kategória került be egy teljes, 9 modulos DevOps-tanterv lefedésére — Linux, hálózatok, AWS,
DevOps-szemlélet, Ansible, konténerek és Kubernetes, CI/CD, valamint logging/monitoring:

| Modul | Kategória | Tételek |
|---|---|---|
| 1. Linux | Linux & Rendszergazda | 10 |
| 2. Hálózatok | Hálózatok | 9 |
| 3. Cloud / AWS | Felhő & IT (bővítve) | +5 |
| 4–5. DevOps + Ansible | DevOps & Automatizálás | 10 |
| 6. Konténerizáció | Konténer & Kubernetes | 8 |
| 7. CI/CD | CI/CD & Pipeline | 7 |
| 8. Logging & monitoring | Monitoring & Observability | 7 |
| 9. Záróprojekt | végigfut a fenti kategóriákon (AWS Workshops, Well-Architected Labs, Google Technical Writing) | — |

> A korábbi „Kreatív média & Design" kategória megszűnt: tartalma szétosztva a fotó, grafika,
> hang és videó kategóriák közé, mert vegyes gyűjtőkategóriává vált.

## 🏢 Vállalatirányítási vonal (2026. július 21.)

Nyolc új kategória a vállalat működtetésének teljes szélességére. **Célcsoport: kis- és
középvállalat, for-profit és nonprofit egyaránt** — ezért a válogatás a KKV-ban ténylegesen
bevezethető rendszerekre súlyoz (Odoo, ERPNext, Zoho, HubSpot), nem csak az enterprise-ra.

| Terület | Kategória | Tételek |
|---|---|---|
| ERP / vállalatirányítás | ERP & Vállalatirányítás | 9 |
| Ügyfél- és partnerkezelés | CRM & Ügyfélkapcsolat | 7 |
| Logisztika, ellátási lánc | Logisztika & Ellátási lánc | 7 |
| Emberi erőforrás | HR & Toborzás | 5 |
| Könyvelés, kontrolling | Könyvelés & Kontrolling | 7 |
| Vállalati mutatók, KPI | Vállalati mutatók & BI | 6 |
| Nonprofit / civil szektor | Nonprofit & Civil szektor | 12 |
| Rendezvényszervezés | Eseményszervezés | 4 |

Öt meglévő tétel a szakmailag helyes kategóriába került át (nem duplikálva): Salesforce Trailhead
→ CRM, MITx Supply Chain + Wharton Operations Management → Logisztika, Saylor BUS301 HR → HR,
Wharton Financial Accounting → Könyvelés.

## Linkellenőrzés

Minden felvett URL ellenőrizve — nem csak HTTP-státusz, hanem **oldalcím/DOM alapján is**, mert
a JS-renderelt „soft 404" 200-as státuszt ad. Ez a menetben három elavult tételt fogott meg
(Linux Foundation LFS167 és LFS169 → *Course Inactive*, Linux Journey → kereskedelmi platformra terelve),
és négy elköltözött linknek találta meg az utódját (Red Hat Ansible → AU094, Juniper → HPE Learning Portal,
GitHub Skills → GitHub Learn, AWS Workshops → AWS Builder Center).

A vállalatirányítási körben ugyanez fogta ki, hogy az **openSAP** beolvadt a SAP Learningbe,
a **PhilanthropyU** megszűnt, és hogy az `eventmanagerblog.com` — egykori rendezvényszakmai
oldal — mára **kaszinó-spam tartalomra** váltott, miközben továbbra is HTTP 200-at ad.
Az Alison mélylinkjei csendben a főoldalra terelnek, ezért onnan csak kategórialap kerülhet be.

## Funkciók
- 🔍 Élő keresés (kurzus / kibocsátó / téma)
- Szűrés téma és **tanúsítvány-típus** szerint (ingyen cert / badge / munka-szim / audit / nyílt)
- CV-érték csillagozás, automatikus rendezés
- Teljesen offline, egyetlen `index.html`

## Élő
👉 **https://nagytam94.github.io/ingyenes-kepzesek/**

> Az adatok változhatnak — kétségnél a kibocsátó oldalán nézz utána.
