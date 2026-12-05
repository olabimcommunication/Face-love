FACE LOVE - SOCIAL WEBSITE

Files:
- index.html: website interface and app features
- firebase.js: Firebase project connection
- firestore.rules: Firestore access rules for this prototype

Added in this update:
- Forgot-password email flow
- In-app notifications when someone likes or comments on a post, sends a friend request, or sends a message
- Notifications are marked read when the member opens the notifications page

Existing features:
- Email/password signup and login
- News feed, likes, comments, text stories (24-hour expiry)
- Member search, friend requests, friend list, private text chat

SETUP:
1. Keep index.html and firebase.js in the same folder.
2. In Firebase Console > Firestore Database > Rules, review and publish firestore.rules.
3. In Firebase Authentication > Settings, configure the authorized domains for your deployed website.
4. Deploy the folder to your web host (for example, Netlify).

IMPORTANT LIMITATIONS:
- This is a prototype, not a finished or security-audited public social network.
- Firebase Storage image/video uploads are not enabled here. Firebase currently requires the Blaze billing plan to use Cloud Storage for Firebase. Do not upgrade unless you understand that pay-as-you-go billing can apply. An external media host is another option.
- Voice/video calls need WebRTC signaling plus a reliable TURN service; these are not configured.
- An admin dashboard needs a securely assigned administrator role and server-side moderation controls; do not grant admin access using a public signup field.
- Before public launch, separate private account data (email and date of birth) from public member profiles, review Firestore rules, add abuse reporting/blocking, rate limits, and test with separate accounts.
- Notifications are in-app only; push notifications to the phone are not configured.
