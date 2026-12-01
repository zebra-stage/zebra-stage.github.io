# Enabling No Read Event

RFID SDK for Android v26.4.1.1120

**Applicable Devices:** RFD40 / RFD90

## Overview

This tutorial provides a walk-through of the steps to configure No Read Event using the [RFID3 API](../../apis/).

## Create the Project

Start by creating a new project in Android Studio. For help, see the [Android Studio tutorial](../tutCreateProjectAndroidStudio/).

Refer to [Hello RFID](../../samples/hellorfid/) to prepare the basic setup to work with an RFID reader, and then follow this guide.

## Details

No Read Event configuration enables a No Read Event to be posted to the application under the following conditions:

- Barcode read session timeout.
- Barcode read session ended before timeout with barcode reads.

## Performing the Operation

### Set No Read Event

Use the following API to set No Read Event:

```java
public void setReaderFeature(ENUM_READER_FEATURE readerFeature, String value)
```

`readerFeature` is the enum value for the event:

```java
ENUM_READER_FEATURE readerFeature = ENUM_READER_FEATURE.SCAN_NO_READ_EVENT;
```

`value` can be `"0"` or `"1"`, where `"0"` represents false and `"1"` represents true.

### Get No Read Event

Use the following API to get the No Read Event configuration:

```java
public String getReaderFeature(ENUM_READER_FEATURE feature, int attValue)
```

Select the enum value for the event:

```java
ENUM_READER_FEATURE readerFeature = ENUM_READER_FEATURE.SCAN_NO_READ_EVENT;
```

This API returns `"true"` or `"false"` as a `String`, which is used to display the status.
