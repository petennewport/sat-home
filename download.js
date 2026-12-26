const form = document.getElementById("download-form");
const agreement = document.getElementById("accept-license");
const button = document.getElementById("download-button");
const releaseStatus = document.getElementById("release-status");
const { installerUrl, licenseApproved } = form.dataset;
const isApproved = licenseApproved === "true";
const releaseAsset = /^https:\/\/github\.com\/petennewport\/sat-home\/releases\/download\/[\w.-]+\/[\w.-]+\.msi$/;
const canDownload = isApproved && releaseAsset.test(installerUrl);

if (canDownload) {
  releaseStatus.textContent = "The signed Windows installer is available. Read and accept the license to download it.";
} else if (installerUrl) {
  releaseStatus.textContent = "The installer link is unavailable. You can still read the license. Please check back for the official installer. Reference SAT-HomeSite-Download-VAL-001.";
}

function updateDownloadButton() {
  button.disabled = !canDownload || !agreement.checked;
}

agreement.addEventListener("change", updateDownloadButton);
window.addEventListener("pageshow", updateDownloadButton);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (canDownload && agreement.checked) {
    window.location.assign(installerUrl);
  }
});

updateDownloadButton();
