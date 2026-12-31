importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js','/firebase-config.js');
if(self.FB_CONFIG.apiKey!=='A_REMPLIR'){firebase.initializeApp(self.FB_CONFIG);firebase.messaging()}
self.addEventListener('fetch',()=>{});
