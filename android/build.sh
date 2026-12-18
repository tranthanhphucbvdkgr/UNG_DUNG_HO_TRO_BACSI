#!/bin/sh
# Đóng gói APK "Doctors Support" từ ung-dung.html của repo.
# Ubuntu/Debian: sudo apt install aapt apksigner android-sdk-platform-23 dalvik-exchange zipalign default-jdk
# Dùng: KEYSTORE=/đường/dẫn/doctorssupport.keystore KS_PASS=matkhau ./android/build.sh
set -e
cd "$(dirname "$0")"
: "${KEYSTORE:?Đặt biến KEYSTORE trỏ tới file khóa ký (không để khóa trong repo)}"
: "${KS_PASS:?Đặt biến KS_PASS là mật khẩu khóa}"
KS_ALIAS="${KS_ALIAS:-doctorssupport}"
AJ=/usr/lib/android-sdk/platforms/android-23/android.jar
BT=/usr/lib/android-sdk/build-tools/debian
rm -rf build && mkdir -p build/gen build/obj build/assets/www
python3 - <<'PY'
s=open('../ung-dung.html',encoding='utf-8').read()
shim=open('android_shim.js',encoding='utf-8').read()
i=s.index('<head>')+len('<head>')
s=s[:i]+'\n<script>'+shim+'</script>\n'+s[i:]
open('build/assets/www/index.html','w',encoding='utf-8').write(s)
PY
aapt package -f -m -J build/gen -M AndroidManifest.xml -S res -I $AJ
javac -nowarn --release 8 -classpath $AJ -d build/obj build/gen/vn/ttytgiongrieng/doctorssupport/R.java src/vn/ttytgiongrieng/doctorssupport/*.java
$BT/dx --dex --min-sdk-version=21 --output=build/classes.dex build/obj
aapt package -f -M AndroidManifest.xml -S res -A build/assets -I $AJ -F build/unsigned.apk -0 png
(cd build && aapt add unsigned.apk classes.dex >/dev/null)
zipalign -f -p 4 build/unsigned.apk build/aligned.apk
apksigner sign --ks "$KEYSTORE" --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" --ks-key-alias "$KS_ALIAS" --min-sdk-version 21 --out DoctorsSupport.apk build/aligned.apk
rm -rf build DoctorsSupport.apk.idsig
echo "Xong: $(pwd)/DoctorsSupport.apk"
