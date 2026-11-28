// Fitur maker/fakeprofff — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("maker/fakeprofff", {
  "name": "fakeprofff",
  "command": [
    "fakeprofff",
    "fakeprof",
    "fakeprofile",
    "fprof"
  ],
  "category": "maker",
  "desc": "Bikin gambar profil palsu dengan 9 pilihan template (via API Cloud)",
  "usage": ".fakeprofff <nama>|<negara>|<likes>|<template 1-9>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
