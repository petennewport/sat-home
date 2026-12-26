# SAT Home Edition website

This repository contains the public product and download page for SAT Home Edition.

The public page includes the Home Edition license and keeps the download disabled until a signed installer is published.

## When the installer is ready

1. Confirm that home-license.txt is the approved agreement and that the same version is included in the installer.
2. Attach the signed Windows MSI to a GitHub Release in this repository. Include the final license and required third-party notices in the release package.
3. Enter the versioned GitHub Release asset URL in data-installer-url in index.html. Use an HTTPS release download URL in this repository with an MSI filename.
4. Open the deployed page. Confirm the download button starts disabled, is enabled only while the agreement checkbox is checked, and starts a download of the correct signed installer. Verify the agreement and installer status with JavaScript disabled as well.

A direct Release asset URL can be used independently of the website. Present the full agreement for acceptance in the installer.

## Download status reference

| Code | When it appears | How to resolve it |
| --- | --- | --- |
| SAT-HomeSite-Download-VAL-001 | An installer URL is configured while the license is still a draft, or the URL is not a versioned MSI asset in this repository. | Confirm that the license is final and the URL in index.html is the approved Release asset. The public page keeps the download unavailable and leaves the license readable. |
