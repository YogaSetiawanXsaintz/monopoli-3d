set -x
adb install -r Raja-Kota-TEST.apk; adb logcat -c
adb shell monkey -p com.vnxy.rajakota.test 1; sleep 75
adb exec-out screencap -p > uji/hp1.png
adb shell input keyevent KEYCODE_BACK; sleep 1; adb shell pidof com.vnxy.rajakota.test
adb logcat -d | grep -iE "chromium.*(CONSOLE|ERROR)|AndroidRuntime|rajakota" | tail -40 > uji/hp.txt
