<div align="center">

<img src="./public/assets/logo.jpg" alt="Workdeck Logo" width="120">

# Workdeck

### Your apps. Your space. Your rules.

**A private, local-first workspace for packaging, installing and running applications away from public exposure.**

[![Status](https://img.shields.io/badge/Status-In%20Development-orange?style=flat-square)](https://github.com/natestudios/workdeck)
[![Platform](https://img.shields.io/badge/Platform-PWA-blue?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
[![Architecture](https://img.shields.io/badge/Architecture-Local--First-222222?style=flat-square)](https://github.com/natestudios/workdeck)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Overview](#overview) · [Features](#features) · [How It Works](#how-it-works) · [Architecture](#architecture) · [Security](#security) · [Roadmap](#roadmap)

</div>

---

## Overview

Not every application needs to live on the internet.

Workdeck is a lightweight, local-first application workspace designed to help individuals and teams privately distribute, install, manage and run their HTML-based applications.

Instead of hosting every application as a publicly accessible website, Workdeck allows applications to be packaged into ZIP files, privately shared with authorized users, and installed directly on their devices.

Once installed, applications run locally through Workdeck without requiring their HTML, CSS, JavaScript or assets to be hosted on a public web server.

Workdeck itself is a Progressive Web Application (PWA), while the applications it manages remain separate, locally stored projects.

**The idea is simple: keep your applications close, your distribution controlled, and unnecessary public exposure to a minimum.**

## Why Workdeck?

Some applications handle sensitive operations, business information, financial activities and administrative responsibilities.

Even when protected by authentication systems, publicly hosted administrative interfaces introduce additional exposure.

Their pages may be discovered, inspected, scraped or analyzed by automated systems and unauthorized visitors.

Workdeck approaches this differently.

Rather than making every administrative interface publicly accessible, applications can be distributed privately as ZIP packages and installed locally by their intended operators.

This provides an additional layer of separation between public-facing services and private administrative interfaces.

Workdeck was conceived with platforms like **Paysol** in mind, where protecting administrative access and reducing unnecessary exposure are particularly important.

## Core Philosophy

- **Private by design:** Applications are distributed through controlled channels rather than exposed as public websites.
- **Local-first:** Installed project files live on the user's device.
- **Independent projects:** Every application maintains its own files, identity and runtime environment.
- **Simple distribution:** Share a ZIP package instead of publishing an administrative website.
- **Offline-ready:** The workspace and installed project files should remain accessible without an internet connection.
- **Lightweight:** A minimal PWA with no unnecessary complexity.

---

## Features

### 1. Project Management

Create and manage multiple independent applications inside one workspace.

Each project has its own identity and application files.

Project information includes:

- Project name.
- Project logo.
- Description.
- Installed version.
- Installation status.
- Last accessed information.

Users can create, edit, open, update and remove projects.

### 2. ZIP Package Installation

Applications are distributed as ZIP packages.

Workdeck handles the installation process:

1. Select a ZIP package.
2. Validate its contents.
3. Read its application structure.
4. Extract its files.
5. Store the extracted files locally.
6. Register the installed project.
7. Make the application accessible through the workspace.

The original directory structure and relative asset references should be preserved.

### 3. Local Application Runtime

Workdeck provides an environment for running installed HTML applications.

Supported project contents include:

- HTML pages.
- CSS stylesheets.
- JavaScript files.
- Images.
- SVG assets.
- Fonts.
- Other static resources.

Applications retain their own internal navigation and functionality.

Workdeck provides the outer workspace interface while keeping individual projects logically separated.

### 4. Package Management

Manage imported application packages from one location.

Planned capabilities include:

- Import packages.
- View package information.
- Reinstall applications.
- Update installed projects.
- Remove unused packages.
- Track installed versions.

### 5. Offline Support

Workdeck is designed to operate offline after its initial successful installation.

The application shell is cached using a Service Worker.

Installed project files are stored locally, allowing users to access their applications without repeatedly downloading their contents.

Internet access remains necessary for applications that communicate with remote APIs or other online services.

### 6. Responsive Workspace

Workdeck is designed for different screen sizes.

**Desktop and large screens:**

- Persistent vertical sidebar.
- Spacious application workspace.
- Responsive project grids.

**Mobile and small screens:**

- Persistent bottom navigation.
- Compact layouts.
- Touch-friendly controls.
- Reduced spacing and appropriately scaled components.

### 7. Appearance

A minimal monochromatic design system.

- Light mode.
- Dark mode.
- System appearance.
- Professional SVG icons.
- Clean typography.
- Subtle borders.
- Balanced neutral surfaces.

The interface prioritizes usability and speed over unnecessary decoration.

---

## How It Works

Workdeck separates the workspace from the applications installed inside it.

```text
                 WORKDECK PWA
                 (Online Hosting)
                       |
                       |
              Workspace Interface
                       |
          +------------+------------+
          |            |            |
       Projects     Packages     Settings
          |            |
          |       Import ZIP
          |            |
          |       Validation
          |            |
          |       Extraction
          |            |
          +------------+
                       |
                Local Storage
                       |
          +------------+------------+
          |            |            |
       Project A    Project B    Project C
          |            |            |
       HTML App     HTML App     HTML App
          |            |            |
          +------------+------------+
                       |
                Local Runtime
````

### Example: Installing Paysol Admin

Imagine creating a project called PAYSOL.

You provide:

* Name: PAYSOL.

* Logo: Paysol logo.

* Description: Paysol administrative console.

* Package: `paysol-admin.zip`.

Workdeck validates and extracts the package into local storage.

The project becomes available in your workspace.

You can open it, navigate through its pages, and interact with its administrative interface.

If a new version becomes available, you can import another ZIP package and update the existing installation.

The same process works for other applications.

### Architecture

Workdeck is intentionally built around a small number of files.

### Project Structure

```text
workdeck/
│
├── index.html
│
├── home.html
│
├── projects.html
│
├── packages.html
│
├── settings.html
│
├── manifest.json
│
├── sw.js
│
├── assets/
│   └── logo.jpg
│
└── README.md
```

### HTML Pages

Each HTML page contains its own CSS and JavaScript internally.

No separate CSS or JavaScript files are required for the Workdeck interface.

| File          | Purpose                                      |
| ------------- | -------------------------------------------- |
| index.html    | Application splash screen and initialization |
| home.html     | Main workspace and overview                  |
| projects.html | Project creation and management              |
| packages.html | ZIP package management                       |
| settings.html | Application settings                         |

### PWA Files

manifest.json

Defines Workdeck's identity, installation behavior, theme and application metadata.

sw.js

Handles application-shell caching, offline access, cache versioning and service worker updates.

### Storage

Workdeck uses browser storage technologies for local application management.

The intended storage architecture includes:

* IndexedDB for project metadata and package records.

* OPFS for extracted project files where supported.

* Appropriate fallback storage for compatible browsers.

Large application files should not be stored in localStorage.

The implementation must account for browser storage limits, permissions and persistence behavior.

### Security Philosophy

Security is one of the primary reasons Workdeck exists.

However, Workdeck should be understood as an additional security boundary, not a replacement for proper application security.

### Reduced Public Exposure

Applications installed through Workdeck do not need to have their HTML interfaces publicly hosted.

This reduces the discoverability and public exposure of private application interfaces.

### Controlled Distribution

Application packages can be shared privately with intended users.

Only trusted packages should be installed.

### Package Integrity

Future package verification should support cryptographic signatures.

This allows Workdeck to verify that a package originates from a trusted publisher and has not been modified after signing.

### Local Isolation

Installed projects should have separate storage boundaries and restricted access to the Workdeck environment.

Imported applications must not automatically gain access to other projects or internal workspace data.

### Backend Security Still Matters

Running an application locally does not automatically make its backend secure.

Applications that perform sensitive operations must continue to implement:

* Proper authentication.

* Server-side authorization.

* Secure session management.

* HTTPS communication.

* Input validation.

* Rate limiting.

* Audit logging.

* Revocable administrative access.

No private API credentials or backend secrets should be embedded in distributed HTML packages.

Important: Local HTML and JavaScript can still be inspected or modified by someone with sufficient access to the device. Workdeck reduces unnecessary public exposure; it does not make client-side code secret or tamper-proof.

### Navigation

Workdeck uses a unified navigation system.

| Section  | Description                                       |
| -------- | ------------------------------------------------- |
| Home     | Workspace overview and recently accessed projects |
| Projects | Create, access and manage installed applications  |
| Packages | Import, install and update ZIP packages           |
| Settings | Appearance, storage and application preferences   |

The navigation remains persistent across the main workspace.

On desktop, it appears as a sidebar.

On mobile, it becomes a bottom navigation bar.

### Technology

Workdeck is built around standard web technologies.

| Technology      | Purpose                                  |
| --------------- | ---------------------------------------- |
| HTML5           | Application structure                    |
| CSS3            | Responsive interface and styling         |
| JavaScript      | Application functionality                |
| PWA             | Installable application experience       |
| Service Workers | Offline application shell                |
| IndexedDB       | Local metadata and storage               |
| OPFS            | Local project file storage               |
| Web APIs        | File access and application capabilities |

The project prioritizes vanilla JavaScript and lightweight implementations.

Avoid unnecessary frameworks and dependencies.

### Development Principles

Workdeck follows a few important development principles:

* Keep the interface simple.

* Keep the application lightweight.

* Prioritize mobile responsiveness.

* Make every interactive element functional.

* Avoid unnecessary dependencies.

* Preserve installed projects during application updates.

* Treat imported packages as untrusted.

* Never expose sensitive backend credentials.

* Keep projects independent.

* Prioritize security and reliability over unnecessary features.

### Roadmap

The following roadmap describes the intended development direction.

* Establish the Workdeck PWA shell.

* Build the splash screen and initialization process.

* Build the main workspace.

* Implement responsive navigation.

* Implement project creation.

* Implement ZIP package importing.

* Implement ZIP validation and safe extraction.

* Implement local project storage.

* Implement the local HTML application runtime.

* Implement project isolation.

* Implement package updates and version management.

* Implement application settings.

* Implement offline support.

* Implement package signature verification.

* Perform security and compatibility testing.

* Prepare the first stable release.

### Limitations

Workdeck operates within the capabilities and restrictions of modern browsers.

Some functionality may differ across browsers and operating systems.

In particular:

* Browser storage can be cleared by users or removed under storage pressure.

* OPFS availability and capabilities vary by browser.

* Local application execution must respect browser origin and sandbox restrictions.

* Some native device capabilities may not be available through a PWA.

* Applications requiring online APIs still need an internet connection.

* Local installations do not automatically synchronize between devices.

Users should maintain backups of important project packages.

### Who Is Workdeck For?

Workdeck is intended for developers, administrators, teams and individuals who need a controlled way to distribute and run private HTML applications.

Potential use cases include:

* Private administrative consoles.

* Internal business tools.

* Private dashboards.

* Local productivity applications.

* Restricted management interfaces.

* Custom HTML-based utilities.

It is particularly useful when an application does not need to be publicly discoverable or hosted as an ordinary website.

### Contributing

Contributions, suggestions and improvements are welcome.

If you find a bug or have an idea that aligns with Workdeck's goals:

* Fork the repository.

* Create a feature branch.

* Make your changes.

* Test your implementation.

* Submit a pull request.

For significant changes, consider opening an issue first to discuss the proposed implementation.

Please prioritize lightweight solutions, browser compatibility, security and maintainability.

### License

This project is distributed under the MIT License, subject to the terms in the repository's `LICENSE` file.
