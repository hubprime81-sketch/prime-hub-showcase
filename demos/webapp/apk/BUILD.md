# بناء ملف APK — مواصفات جاهزة (بدون أي حساب)

كل حاجة جاهزة هنا. لما يبقى فيه موافقة، الخطوة واحدة: PWABuilder على لينك التطبيق.

## بيانات الحزمة (Package)
- **Package ID:** `com.primehub.app`
- **App name:** برايم هب
- **Short name:** برايم هب
- **Version:** 1.0.0 / versionCode 1
- **Start URL:** https://hubprime81-sketch.github.io/prime-hub-showcase/demos/webapp/
- **Theme:** #0A1F3C · **Background:** #F6F3EC · **Direction:** RTL · **Lang:** ar
- **Display:** standalone · **Orientation:** portrait

## الأيقونات
icon-48 / 72 / 96 / 144 / 192 / 512 (PNG) + icon.svg — كلها هنا وفي جذر التطبيق.

## ملاحظات
- PWABuilder بيطلب تسجيل دخول بحساب (GitHub/Microsoft) عشان يبني ويوقّع. مفيش حساب اتعمل.
- بديل بدون أي حساب: Capacitor/Bubblewrap محليًا — محتاج JDK + Android SDK (مش متوفرين في البيئة الحالية).
- التوقيع: مفتاح التوقيع بيتولد وقت البناء — لازم يتحفظ، لأن أي تحديث بعد كده لازم يتوقّع بنفس المفتاح.
