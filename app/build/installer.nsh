!macro customInstall
  IfFileExists "$INSTDIR\使用说明与功能介绍.html" 0 +2
    CreateShortCut "$SMPROGRAMS\白龙司书桌宠 - 使用说明.lnk" "$INSTDIR\使用说明与功能介绍.html"
!macroend

!macro customUnInstall
  Delete "$SMPROGRAMS\白龙司书桌宠 - 使用说明.lnk"
  DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "io.github.xiaolongniang.bailong-sishu-desktop-pet"
!macroend