# Nordhaven Bank

![Nordhaven Bank logo](media/logo2.webp)

Nordhaven Bank is a portfolio case study by Dannell Bayer for a full-stack banking application built during the **Systemutvecklare .NET** program at **YH Akademin**. The project was completed and submitted on **25 November 2026**.

This repository contains the static showcase. The original C# banking application lives in a separate repository. Screenshots, recordings, and technical evidence preserve the completed project after its Azure deployment is retired.

- [Showcase website](https://dannellbayer.com/nordhaven-bank/)
- [Original application repository](https://github.com/danitechworks/Bank)

![Nordhaven Bank dashboard showing customer, account, and balance statistics by country](media/dashboard.webp)

## Original banking application

The public dashboard presented country-level statistics and Top 10 customer lists. Staff could register and update customers, search customer records, review account histories, and process deposits, withdrawals, and transfers with confirmation dialogs and receipts. ASP.NET Core Identity handled sign-in, and role-based authorization controlled access to Admin and Cashier workflows, including user administration.

The solution contained four projects. **Web** served the MVC interface, **Services** held shared business logic, and **DataAccessLayer** used repositories and Entity Framework Core Database First to access SQL Server. **SuspiciousActivity.Scanner** was a standalone C# console program that used the shared services to review transactions and generate country reports. Authorized staff could also run a scan and retrieve reports through the web application.

## Technology stack

![ASP.NET Core MVC](https://img.shields.io/badge/ASP.NET%20Core%20MVC-083851)
![SQL Server](https://img.shields.io/badge/SQL%20Server-095F60)
![Vanilla JavaScript](https://img.shields.io/badge/Vanilla%20JavaScript-0E7C7B)

| Project | Technologies |
| --- | --- |
| Original banking application | C#, ASP.NET Core MVC, ASP.NET Core Identity, Entity Framework Core Database First, SQL Server, Microsoft Azure |
| Static showcase | HTML5, CSS3, vanilla JavaScript, GitHub Pages |

## Showcase features

- English and Swedish content with a persistent language preference.
- Responsive layouts and keyboard-accessible screenshot galleries.
- Short workflow demonstrations with native video controls.
- A software architecture diagram and documentation of the four application projects.
- Original Lighthouse desktop audit results and Azure App Service monitoring evidence.

## Performance and deployment

The **original banking application** was audited with Lighthouse on desktop on **31 December 2026**.

| Performance | Accessibility | Best Practices | SEO |
| ---: | ---: | ---: | ---: |
| 77/100 | 96/100 | 96/100 | 91/100 |

The application ran in **Sweden Central** on **Azure App Service Free F1** with Windows hosting and an **Azure SQL Database Basic** instance. An **Azure for Students** subscription provided credits for the database. The showcase includes monitoring from the demonstration session, which included a startup issue resolved by restarting App Service.

## Repository structure

| Path | Contents |
| --- | --- |
| `index.html` | Page structure and navigation |
| `styles.css` | Brand styling and responsive layouts |
| `content.js` | English and Swedish content and media metadata |
| `app.js` | Language switching, screenshot viewer, and media rendering |
| `media/` | Publication-ready branding, screenshots, recordings, and the locally hosted Inter font |
| `assets/` | Local source captures excluded from version control and publication |

## Preview locally

Run this command from the repository root with Python 3 installed.

```sh
python -m http.server 8000
```

Open [the local preview](http://localhost:8000/). The showcase has no dependency installation or build step.

## Deploy with GitHub Pages

1. Place `index.html`, `styles.css`, `content.js`, `app.js`, and the entire `media/` directory at the root of a publishing branch such as `gh-pages`. Keep the original captures in `assets/` local.
2. In the showcase repository, open **Settings → Pages**, choose **Deploy from a branch**, select the publishing branch and **/ (root)**, then save.
3. Once GitHub Pages finishes publishing, verify that the showcase and its media load at the project URL. Asset paths are relative so the site can run under the `/nordhaven-bank/` path.

[GitHub Pages publishing source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Developer

**Dannell Bayer — .NET Software Developer Student**

- [Portfolio](https://dannellbayer.com)
- [GitHub](https://github.com/danitechworks)
- [LinkedIn](https://www.linkedin.com/in/dannell-bayer)
