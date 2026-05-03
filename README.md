# 🎓 UPES BI — Projet Business Intelligence

> Dashboard universitaire pour analyser les données de l'UPES  
> **Stack : Angular 17 + Spring Boot 3 + PostgreSQL 17**

---

## 📋 Table des matières

- [Présentation](#présentation)
- [Architecture](#architecture)
- [Technologies utilisées](#technologies-utilisées)
- [Prérequis](#prérequis)
- [Installation](#installation)
  - [Base de données PostgreSQL](#1-base-de-données-postgresql)
  - [Backend Spring Boot](#2-backend-spring-boot)
  - [Frontend Angular](#3-frontend-angular)
- [Commandes utilisées](#commandes-utilisées)
- [Structure du projet](#structure-du-projet)
- [API Endpoints](#api-endpoints)
- [Fonctionnalités](#fonctionnalités)
- [Auteur](#auteur)

---

## 🎯 Présentation

UPES BI est une solution **Business Intelligence** développée pour analyser les données universitaires de l'UPES. Elle transforme les données brutes en tableaux de bord interactifs avec KPIs, graphiques et rapports.

### Domaines couverts
- 🎓 **Données étudiants** — inscriptions, réussite, abandons
- 👨‍🏫 **Données enseignants** — corps enseignant, grades, départements
- 💰 **Finances** — recettes, dépenses, bilan annuel
- 🏛️ **Salles / logistique** — occupation et disponibilité
- 📊 **Notes & réussite** — performances académiques par filière

---

## 🏗️ Architecture

```
┌─────────────────┐     REST API      ┌──────────────────┐     JDBC      ┌─────────────────┐
│   Angular 17    │ ◄────────────────► │  Spring Boot 3   │ ◄────────────► │  PostgreSQL 17  │
│  localhost:4200 │                    │  localhost:8080  │               │  localhost:5432 │
└─────────────────┘                    └──────────────────┘               └─────────────────┘
```

---

## 🛠️ Technologies utilisées

### Backend
| Technologie | Version | Rôle |
|-------------|---------|------|
| Java | 17 | Langage de programmation |
| Spring Boot | 3.5.14 | Framework backend |
| Spring Data JPA | 3.5.14 | ORM / accès données |
| Hibernate | 6.6 | Implémentation JPA |
| PostgreSQL Driver | - | Connecteur base de données |
| Lombok | - | Réduction du boilerplate |
| Maven | 3.9.15 | Gestionnaire de dépendances |

### Frontend
| Technologie | Version | Rôle |
|-------------|---------|------|
| Angular | 17+ | Framework frontend |
| TypeScript | 5+ | Langage de programmation |
| Chart.js | 4+ | Graphiques et visualisations |
| ng2-charts | - | Intégration Chart.js / Angular |
| SCSS | - | Styles CSS avancés |
| Node.js | 24+ | Runtime JavaScript |

### Base de données
| Technologie | Version | Rôle |
|-------------|---------|------|
| PostgreSQL | 17 | Base de données relationnelle |
| pgAdmin 4 | - | Interface graphique PostgreSQL |

---

## 📦 Prérequis

Avant de commencer, assure-toi d'avoir installé :

- ✅ **Java JDK 17+** — [Télécharger](https://adoptium.net)
- ✅ **Maven 3.9+** — [Télécharger](https://maven.apache.org/download.cgi)
- ✅ **Node.js 18+** — [Télécharger](https://nodejs.org)
- ✅ **Angular CLI** — `npm install -g @angular/cli`
- ✅ **PostgreSQL 17** — [Télécharger](https://www.enterprisedb.com/downloads/postgres-postgresql-downloads)
- ✅ **Git** — [Télécharger](https://git-scm.com/download/win)

---

## 🚀 Installation

### 1. Base de données PostgreSQL

#### Créer la base de données
Ouvre **pgAdmin 4** ou **SQL Shell (psql)** et exécute :

```sql
CREATE DATABASE upes_bi;
```

#### Créer les tables (schéma)
Dans le Query Tool de pgAdmin, ouvre et exécute le fichier `01_schema.sql` :

```sql
-- Supprimer les 2 premières lignes avant d'exécuter dans pgAdmin :
-- CREATE DATABASE upes_bi;
-- \c upes_bi;

CREATE TABLE filieres (
    id SERIAL PRIMARY KEY,
    code VARCHAR(10) NOT NULL UNIQUE,
    nom VARCHAR(100) NOT NULL,
    departement VARCHAR(100),
    duree_ans INT DEFAULT 3
);
-- ... (voir fichier 01_schema.sql complet)
```

#### Insérer les données fictives
Exécute ensuite le fichier `02_data.sql` :

```sql
-- Supprimer la première ligne avant d'exécuter dans pgAdmin :
-- \c upes_bi;

INSERT INTO filieres (code, nom, departement, duree_ans) VALUES ...
-- ... (voir fichier 02_data.sql complet)
```

#### Vérifier les données
```sql
SELECT 'etudiants'   AS table_name, COUNT(*) FROM etudiants   UNION ALL
SELECT 'enseignants'             , COUNT(*) FROM enseignants  UNION ALL
SELECT 'matieres'                , COUNT(*) FROM matieres     UNION ALL
SELECT 'notes'                   , COUNT(*) FROM notes        UNION ALL
SELECT 'salles'                  , COUNT(*) FROM salles       UNION ALL
SELECT 'finances'                , COUNT(*) FROM finances;
```

Résultat attendu :
```
etudiants   | 50
enseignants | 15
matieres    | 18
notes       | 50+
salles      | 10
finances    | 21
```

---

### 2. Backend Spring Boot

#### Cloner le projet
```bash
git clone https://github.com/jordan097/upes-bi-project.git
cd upes-bi-project
```

#### Configurer la base de données
Ouvre `src/main/resources/application.properties` et configure :

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/upes_bi
spring.datasource.username=postgres
spring.datasource.password=TON_MOT_DE_PASSE
spring.datasource.driver-class-name=org.postgresql.Driver

spring.jpa.hibernate.ddl-auto=none
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

server.port=8080
```

#### Compiler le projet
```bash
mvn clean compile
```

#### Lancer le serveur
```bash
mvn spring-boot:run
```

Le serveur démarre sur `http://localhost:8080`

#### Tester l'API
```bash
# Liste des étudiants
curl http://localhost:8080/api/etudiants

# Stats étudiants
curl http://localhost:8080/api/etudiants/stats

# Bilan financier
curl http://localhost:8080/api/finances/bilan/2024-2025
```

---

### 3. Frontend Angular

#### Cloner le projet frontend
```bash
git clone https://github.com/jordan097/upes-bi-frontend.git
cd upes-bi-frontend
```

#### Installer les dépendances
```bash
npm install
```

#### Installer Chart.js
```bash
npm install chart.js ng2-charts
```

#### Lancer l'application
```bash
ng serve
```

L'application démarre sur `http://localhost:4200`

#### Builder pour la production
```bash
ng build --configuration development
```

---

## 📝 Commandes utilisées

### Configuration Git
```bash
git config --global user.name "haythem"
git config --global user.email "ton@email.com"
```

### Backend — Commandes Maven
```bash
# Vérifier la version Maven
mvn -version

# Nettoyer et compiler
mvn clean compile

# Nettoyer, compiler et installer
mvn clean install -U

# Lancer le serveur Spring Boot
mvn spring-boot:run
```

### Frontend — Commandes Angular CLI
```bash
# Installer Angular CLI globalement
npm install -g @angular/cli

# Vérifier la version Angular
ng version

# Créer un nouveau projet Angular
ng new upes-bi-frontend --routing --style=scss

# Installer les dépendances Chart.js
npm install chart.js ng2-charts

# Générer des composants
ng generate component features/etudiants
ng generate component features/enseignants
ng generate component features/finances
ng generate component features/salles
ng generate component features/notes
ng generate component features/profil
ng generate component layout/sidebar
ng generate component layout/header

# Générer des services
ng generate service core/services/etudiant
ng generate service core/services/enseignant
ng generate service core/services/finance
ng generate service core/services/salle

# Générer des pipes
ng generate pipe shared/pipes/type-filter
ng generate pipe shared/pipes/statut-filter

# Lancer le serveur de développement
ng serve

# Builder le projet
ng build --configuration development
```

### Commandes Git
```bash
# Initialiser un repository
git init

# Ajouter tous les fichiers
git add .

# Créer un commit
git commit -m "Initial commit - Spring Boot backend UPES BI"

# Ajouter le remote origin
git remote add origin https://github.com/jordan097/upes-bi-project.git

# Changer la branche en main
git branch -M main

# Pousser sur GitHub (backend)
git push -u origin main

# Pousser sur GitHub (frontend - branche frontend)
git push -u origin main:frontend

# Mettre à jour GitHub après modifications
git add .
git commit -m "Description de ta modification"
git push
```

---

## 📁 Structure du projet

### Backend (Spring Boot)
```
upes-bi-backend/
├── src/
│   ├── main/
│   │   ├── java/tn/upes/bi/upes_bi_backend/
│   │   │   ├── UpesBiBackendApplication.java
│   │   │   ├── config/
│   │   │   │   └── CorsConfig.java
│   │   │   ├── entity/
│   │   │   │   ├── Etudiant.java
│   │   │   │   ├── Enseignant.java
│   │   │   │   ├── Filiere.java
│   │   │   │   ├── Matiere.java
│   │   │   │   ├── Note.java
│   │   │   │   ├── Salle.java
│   │   │   │   └── Finance.java
│   │   │   ├── repository/
│   │   │   │   ├── EtudiantRepository.java
│   │   │   │   ├── EnseignantRepository.java
│   │   │   │   ├── FiliereRepository.java
│   │   │   │   ├── SalleRepository.java
│   │   │   │   └── FinanceRepository.java
│   │   │   ├── service/
│   │   │   │   ├── EtudiantService.java
│   │   │   │   ├── EnseignantService.java
│   │   │   │   ├── SalleService.java
│   │   │   │   └── FinanceService.java
│   │   │   └── controller/
│   │   │       ├── EtudiantController.java
│   │   │       ├── EnseignantController.java
│   │   │       ├── SalleController.java
│   │   │       └── FinanceController.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── pom.xml
└── README.md
```

### Frontend (Angular)
```
upes-bi-frontend/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   └── services/
│   │   │       ├── etudiant.ts
│   │   │       ├── enseignant.ts
│   │   │       ├── finance.ts
│   │   │       └── salle.ts
│   │   ├── features/
│   │   │   ├── etudiants/
│   │   │   ├── enseignants/
│   │   │   ├── finances/
│   │   │   ├── salles/
│   │   │   ├── notes/
│   │   │   └── profil/
│   │   ├── layout/
│   │   │   ├── sidebar/
│   │   │   └── header/
│   │   ├── shared/
│   │   │   └── pipes/
│   │   │       ├── type-filter-pipe.ts
│   │   │       └── statut-filter-pipe.ts
│   │   ├── app.ts
│   │   ├── app.html
│   │   ├── app.scss
│   │   ├── app.routes.ts
│   │   └── app.config.ts
│   ├── styles.scss
│   └── index.html
├── package.json
├── angular.json
└── README.md
```

---

## 🔌 API Endpoints

### Étudiants
| Méthode | URL | Description |
|---------|-----|-------------|
| GET | `/api/etudiants` | Liste de tous les étudiants |
| GET | `/api/etudiants/{id}` | Détail d'un étudiant |
| GET | `/api/etudiants/stats` | KPIs étudiants |
| GET | `/api/etudiants/statut/{statut}` | Filtrer par statut |
| GET | `/api/etudiants/niveau/{niveau}` | Filtrer par niveau |

### Enseignants
| Méthode | URL | Description |
|---------|-----|-------------|
| GET | `/api/enseignants` | Liste de tous les enseignants |
| GET | `/api/enseignants/{id}` | Détail d'un enseignant |
| GET | `/api/enseignants/stats` | KPIs enseignants |
| GET | `/api/enseignants/departement/{dep}` | Filtrer par département |

### Salles
| Méthode | URL | Description |
|---------|-----|-------------|
| GET | `/api/salles` | Liste de toutes les salles |
| GET | `/api/salles/{id}` | Détail d'une salle |
| GET | `/api/salles/stats` | KPIs salles |
| GET | `/api/salles/type/{type}` | Filtrer par type |

### Finances
| Méthode | URL | Description |
|---------|-----|-------------|
| GET | `/api/finances` | Liste de toutes les finances |
| GET | `/api/finances/bilan/{annee}` | Bilan par année |
| GET | `/api/finances/annees` | Liste des années disponibles |

---

## ✨ Fonctionnalités

### Dashboard
- ✅ Sidebar de navigation avec 5 sections
- ✅ Header avec recherche globale
- ✅ Date et heure en temps réel
- ✅ Design responsive

### Étudiants
- ✅ KPIs (total, inscrits, diplômés, abandons)
- ✅ Graphique camembert — répartition par statut
- ✅ Graphique courbe — évolution des inscriptions
- ✅ Graphique barres — inscriptions par filière
- ✅ Filtres par niveau, statut et filière
- ✅ Page profil étudiant détaillée

### Enseignants
- ✅ KPIs (total, professeurs, maîtres de conf, assistants)
- ✅ Graphique camembert — répartition par grade
- ✅ Graphique barres — enseignants par département
- ✅ Liste complète des enseignants

### Finances
- ✅ KPIs (recettes, dépenses, solde)
- ✅ Sélecteur d'année universitaire
- ✅ Graphique camembert recettes et dépenses
- ✅ Graphique barres comparatif

### Salles
- ✅ KPIs (total salles, capacité, amphithéâtres, labos)
- ✅ Graphique répartition par type
- ✅ Liste détaillée avec équipements

### Notes & Réussite
- ✅ Taux de réussite et d'abandon global
- ✅ Graphique répartition par statut
- ✅ Graphique par filière

---

## 👤 Auteur

**haythem** — [@jordan097](https://github.com/jordan097)

- 🔗 Backend : [upes-bi-project](https://github.com/jordan097/upes-bi-project)
- 🔗 Frontend : [upes-bi-frontend](https://github.com/jordan097/upes-bi-frontend)

---

## 📄 Licence

Ce projet est développé dans le cadre du cours **Business Intelligence** à l'UPES.

---

*Documentation générée pour le projet UPES BI — 2024/2025*
