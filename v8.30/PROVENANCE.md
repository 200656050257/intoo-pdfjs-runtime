# Distribution du moteur PDF.js

Les modules PDF.js 6.5.447, build c7ca8a32e, proviennent de la distribution Mozilla Firefox installée. Les fichiers de code sont distribués sous Apache 2.0. Les répertoires de polices et de tables incluent les notices de la distribution. Ce moteur sert exclusivement d’actif statique versionné. Publier ce dossier sur un hébergement de confiance sans y déposer de documents ni d’index clients.

V8.28 ajoute un import de compatibilité Map en tête des deux modules. Héberger compat-map.mjs auprès de pdf.mjs et pdf.worker.mjs avec le même type MIME JavaScript. Le module conserve les implémentations natives lorsqu’elles sont présentes.

V8.29 étend le même module à Uint8Array.prototype.toHex pour le calcul d’empreinte de PDF.js. La méthode native reste utilisée lorsqu’elle existe.
