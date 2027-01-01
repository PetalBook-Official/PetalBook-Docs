---
title: Get and install the app
draft: true
---

[简体中文](../zh-CN/install.md)

This page explains how to get PetalBook on each device, and how to update it.

The installers are on the [download page](https://petalbook.app/download/). Download PetalBook only from that page or from the app store of your device.

The apps connect to the official PetalBook service. To use another PetalBook server, open its address in a browser.

## Use PetalBook in a browser

There is nothing to install. Open <https://web.petalbook.app> and sign in. For another server, use the address that its administrator gives you.

A browser loads the current version when you open the page. After an update of the server, reload a tab that was already open.

## Mac

You need macOS 13 or later. One download serves Macs with Apple silicon and Macs with Intel processors.

1. Open the [download page](https://petalbook.app/download/) and download PetalBook for Mac.
2. Open the downloaded file (`.dmg`).
3. Drag PetalBook into “Applications”.
4. Open PetalBook from “Applications”.

To update, see [Update the computer app](#update-the-computer-app).

## Windows

You need Windows 10 or later, 64-bit.

1. Open the [download page](https://petalbook.app/download/) and download PetalBook for Windows.
2. Open the downloaded file (`.exe`).
3. Follow the steps of the installer. Install it for yourself only, so that it can update itself.

To update, see [Update the computer app](#update-the-computer-app).

## Linux

You need a 64-bit Intel or AMD computer. Choose one of two packages on the [download page](https://petalbook.app/download/).

**Debian, Ubuntu, and related systems (`.deb`)**

1. Download the `.deb` file.
2. Open a terminal in the folder of the file and run `sudo apt install ./` followed by the file name.

To update, download the new `.deb` file and install it in the same way.

**Other systems (AppImage)**

1. Make sure that Git is installed.
2. Download the AppImage and put it in a folder where you can write.
3. In the properties of the file, allow it to run as a program, or run `chmod +x` followed by the file name.
4. Open the file.

If the AppImage does not start, use the `.deb` package where your system supports it. To update, see [Update the computer app](#update-the-computer-app).

## Update the computer app

The app looks for new versions itself. To see how it stands, open “Settings” > “About”. On a metered connection, a new version may wait there until you press “Download”.

1. When a new version has been downloaded, the app says “A new version is ready”.
2. Press “Restart to update”. The app closes and opens again with your windows. If you press “Later”, the version is installed when you quit the app.

To look at once, open “Settings” > “About” and press “Check for updates”. The app's menu also has “Check for Updates…”: in the “PetalBook” menu on a Mac, and under “Help” on Windows and Linux.

Some installations cannot update themselves, for example a `.deb` package, or an app installed for all users of a Windows computer. The app does not announce new versions there by itself, so look under “Settings” > “About” from time to time. When it offers “Download the new version by hand”, press it, and install the new version over the old one.

## iPhone and iPad

You need iOS or iPadOS 18 or later.

1. Open the [download page](https://petalbook.app/download/) and follow the link to the App Store.
2. Install PetalBook as you install other apps.

To update, use the App Store. With automatic updates turned on, the system does this for you.

## Android

You need Android 11 or later. If the app asks you to update “Android System WebView”, update it in Google Play.

Get the app in one of two ways, both from the [download page](https://petalbook.app/download/):

- **Google Play**: install it as you install other apps. Google Play updates it.
- **The package from the website (APK)**: see [Install the APK on Android](android-apk.md). This app updates itself.

## When the app asks you to update

An app that is too old for the server asks you to update it. Update it as described above for your device. If a page was made by a newer version of the app, you can only read it until you update.

Related pages: [Your account](accounts.md), [Use PetalBook without a connection](devices.md), [Get help and send feedback](support.md).
