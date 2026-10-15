# Cahier des charges – Application de gestion de maquis (Restaurant & Bar)

## 1. Contexte et objectifs
Le maquis est un lieu de restauration et de convivialité typique en Côte d’Ivoire.  
Objectif : digitaliser la gestion des ventes, commandes clients, commandes fournisseurs et stocks afin d’améliorer la rentabilité, réduire les pertes et faciliter le suivi des activités.

---

## 2. Modules fonctionnels

### 2.1 Gestion des ventes
- **Enregistrement des ventes** en temps réel (plats, boissons).
- **Interface serveur** simple et intuitive (smartphone/tablette).
- **Tickets/factures automatiques** imprimés ou envoyés par SMS/WhatsApp.
- **Suivi des paiements** : espèces, mobile money, carte bancaire.
- **Rapports journaliers** par serveur ou caisse.

### 2.2 Commandes clients
- **Prise de commande par table** ou par client individuel.
- **Modification/annulation** possible avant validation.
- **Statut de commande** : en attente → en préparation → servi → payé.
- **Historique des commandes** par client ou par table.
- **Option de réservation** (tables, événements).

### 2.3 Commandes fournisseurs
- **Gestion des achats** : boissons, matières premières, consommables.
- **Création de bons de commande** avec validation par le gestionnaire.
- **Suivi des livraisons** et des paiements fournisseurs.
- **Historique des commandes** pour analyse des coûts.
- **Alertes de réapprovisionnement** basées sur le stock minimum.

### 2.4 Gestion des stocks
- **Entrées et sorties automatiques** liées aux ventes et aux achats.
- **Inventaire manuel** avec possibilité de correction.
- **Alertes de rupture de stock** ou de surstock.
- **Rapports sur pertes et écarts** (vols, gaspillage).
- **Tableau de bord** avec niveaux de stock en temps réel.

---

## 3. Rapports et statistiques
- **Chiffre d’affaires** journalier, hebdomadaire, mensuel.
- **Produits les plus vendus** (plats, boissons).
- **Suivi des marges et bénéfices**.
- **Comparaison des ventes** par serveur, par période.
- **Exportation des données** (Excel, PDF).

---

## 4. Utilisateurs et rôles
- **Administrateur** : accès complet (paramétrage, rapports, gestion utilisateurs).
- **Serveur** : prise de commande, encaissement.
- **Gestionnaire** : suivi des stocks et fournisseurs.
- **Comptable** : accès aux rapports financiers et exportation.

---

## 5. Contraintes techniques
- **Application mobile** (Android/iOS) + **version web**.
- **Interface intuitive** adaptée aux réalités locales.
- **Fonctionnement offline** avec synchronisation dès connexion internet.
- **Sécurité des données** : authentification, sauvegarde automatique.
- **Multi-utilisateurs** avec gestion des droits.

---

## 6. Évolutivité
- **Intégration des paiements mobiles** (Orange Money, MTN Mobile Money, Wave).
- **Module de fidélisation client** (points, réductions).
- **Gestion multi-maquis** dans une seule application.
- **Connexion à un logiciel de comptabilité** externe.

---

## 7. Budget et planning
- **Estimation des coûts** : développement, hébergement, maintenance.
- **Planning de réalisation** :
  - Phase 1 : Analyse & conception
  - Phase 2 : Développement
  - Phase 3 : Tests & validation
  - Phase 4 : Déploiement
  - Phase 5 : Formation du personnel
- **Maintenance évolutive** prévue sur 12 mois.

---
