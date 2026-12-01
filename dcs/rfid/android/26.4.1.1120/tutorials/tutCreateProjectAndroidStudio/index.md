# Creating a Visual Studio Project with the MAUI RFID SDK

RFID SDK for Android 26.4.1.1120

## Overview

This tutorial guides you through creating a new MAUI Android application project using Visual Studio. The tutorial and project use the following requirements:

1. Minimum SDK version: API 29 — Android 10 (Q).
2. Target SDK version: API 36 — Android 16.
3. Development environment: .NET 10.0.
4. Visual Studio 2026 or later.
5. MAUI target framework: `net10.0-android`.

## Installation

Install Visual Studio, or modify your existing installation, and install the **.NET Multi-platform App UI development** workload with its default optional installation options.

![Visual Studio Installer showing the .NET Multi-platform App UI development workload](images/visual-studio-workload.jpeg)

## Create the Project

Start Visual Studio 2026 and select **File > New > Project > .NET MAUI App**. Follow the on-screen steps in Visual Studio.

![Create a new project in Visual Studio using the .NET MAUI App template](images/create-maui-project.jpeg)

Select the project name, location, and other settings as shown below.

![Configure the MAUI project name, location, and solution](images/configure-project.jpeg)

Select the .NET version. This tutorial uses **.NET 10**.

## Enable the RFID SDK in the Project

Right-click **Dependencies** in Solution Explorer, select **Add Project References > Browse**, and select `MauiJavaSdkBinding.dll` as shown below.

![Browse for the MAUI RFID SDK binding library in Reference Manager](images/add-project-reference.jpeg)

Make sure `rfidapi3lib.aar` is also present in the same folder.

![The MAUI binding DLL and RFID API3 AAR library in the same folder](images/binding-library-files.png)

The `MauiJavaSdkBinding.dll` reference is now added under **Dependencies > Assemblies**.

![MAUI RFID SDK binding selected in Reference Manager](images/binding-reference.jpeg)

![Solution Explorer showing the MauiJavaSdkBinding assembly reference](images/maui-android-app.jpeg)

Your project is now ready with the RFID SDK for MAUI (Android) module.

## Import the RFID API3 Package

After adding the dependency:

1. Open `MainPage.xaml.cs` in the editor.
2. Add the following namespace import:

```csharp
using Com.Zebra.Rfid.Api3;
```

![MainPage.xaml.cs importing the Com.Zebra.Rfid.Api3 namespace](images/import-api3-namespace.jpeg)
