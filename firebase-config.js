// Firebase の「ウェブアプリ」の設定値をここに入れると、Googleログインで端末どうしの同期が使えるようになります。
// この値はページに公開されても大丈夫なものです（データは Firestore のセキュリティルールで守ります）。
// null のままなら、記録はブラウザの中にだけ保存されます。
window.FIREBASE_CONFIG = null;
/* 例:
window.FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  appId: "..."
};
*/
