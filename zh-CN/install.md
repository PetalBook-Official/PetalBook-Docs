---
title: 下载和安装应用
draft: true
---

[English](../en-US/install.md)

本页说明怎样在各种设备上使用 PetalBook，以及怎样更新。

安装包在[下载页面](https://petalbook.app/download/)。请只从下载页面或设备的应用商店获取 PetalBook。

应用连接 PetalBook 官方服务。使用其他 PetalBook 服务器时，请在浏览器中打开它的地址。

## 在浏览器中使用

无需安装。打开 <https://web.petalbook.app> 并登录。使用其他服务器时，打开其管理员提供的地址。

浏览器打开页面时加载当前版本。服务器更新后，请刷新原先已经打开的标签页。

## Mac

需要 macOS 13 或更高版本。Apple 芯片和 Intel 处理器的 Mac 使用同一个安装包。

1. 打开[下载页面](https://petalbook.app/download/)，下载 Mac 版。
2. 打开下载的文件（`.dmg`）。
3. 把 PetalBook 拖到「应用程序」中。
4. 从「应用程序」打开 PetalBook。

更新方法见[更新电脑应用](#更新电脑应用)。

## Windows

需要 64 位的 Windows 10 或更高版本。

1. 打开[下载页面](https://petalbook.app/download/)，下载 Windows 版。
2. 打开下载的文件（`.exe`）。
3. 按安装程序的提示操作。选择只为自己安装，应用才能自行更新。

更新方法见[更新电脑应用](#更新电脑应用)。

## Linux

需要 64 位 Intel 或 AMD 处理器的电脑。在[下载页面](https://petalbook.app/download/)从两种安装包中选一种。

**Debian、Ubuntu 及同类系统（`.deb`）**

1. 下载 `.deb` 文件。
2. 在文件所在的文件夹中打开终端，运行 `sudo apt install ./`，后面接文件名。

更新时下载新的 `.deb` 文件，按同样方法安装。

**其他系统（AppImage）**

1. 确认已经安装 Git。
2. 下载 AppImage，放在你有写入权限的文件夹中。
3. 在文件属性中允许它作为程序运行，或运行 `chmod +x`，后面接文件名。
4. 打开该文件。

AppImage 无法启动时，在支持 `.deb` 的系统上改用 `.deb`。更新方法见[更新电脑应用](#更新电脑应用)。

## 更新电脑应用

应用会自行检查新版本，当前情况见「设置」 > 「关于」。使用按流量计费的网络时，新版本可能要在那里按「下载」后才下载。

1. 新版本下载完成后，应用提示「新版本已就绪」。
2. 按「重启以更新」。应用关闭后重新打开，窗口恢复原状。按「稍后」时，新版本在退出应用时安装。

要立即检查，打开「设置」 > 「关于」，按「检查更新」。应用菜单中也有「检查更新…」：Mac 上在「PetalBook」菜单中，Windows 和 Linux 上在「帮助」菜单中。

有些安装方式无法自行更新，例如 `.deb` 包，或者在 Windows 上为所有用户安装的应用。这时应用不会主动提示新版本，请不时查看「设置」 > 「关于」。出现「手动下载新版本」时按它，把新版本覆盖安装到旧版本上。

## iPhone 和 iPad

需要 iOS 或 iPadOS 18 或更高版本。

1. 打开[下载页面](https://petalbook.app/download/)，按链接前往 App Store。
2. 像安装其他应用一样安装 PetalBook。

更新通过 App Store 进行。开启自动更新后，系统会自动完成。

## Android

需要 Android 11 或更高版本。应用要求更新「Android System WebView」时，请在 Google Play 中更新。

有两种获取方式，都从[下载页面](https://petalbook.app/download/)进入：

- **Google Play**：像安装其他应用一样安装，由 Google Play 更新。
- **官网的安装包（APK）**：见[在 Android 上安装 APK](android-apk.md)。这种应用会自行更新。

## 应用要求更新时

应用版本过旧、服务器无法支持时，会要求更新。请按上面对应设备的方法更新。页面由更新版本的应用创建时，更新之前只能阅读。

相关页面：[账号](accounts.md)、[没有网络时使用 PetalBook](devices.md)、[获取帮助和发送反馈](support.md)。
