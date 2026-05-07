$ErrorActionPreference = "Stop"

# Define paths
$baseDir = "c:\Users\Acer\Desktop\Beauty-Parlor"
$assetsDir = Join-Path $baseDir "assets"

# 1. Create assets directory if it doesn't exist
if (-not (Test-Path $assetsDir)) {
    New-Item -ItemType Directory -Path $assetsDir | Out-Null
    Write-Host "Created assets directory."
}

# 2. Move all images from subdirectories (except assets) to assets folder
$imageExtensions = @("*.png", "*.jpg", "*.jpeg", "*.svg", "*.webp", "*.gif", "*.ico")
$subDirsToSearch = @("images", "client", "server", "assetc")

foreach ($subDir in $subDirsToSearch) {
    $dirPath = Join-Path $baseDir $subDir
    if (Test-Path $dirPath) {
        Write-Host "Searching for images in $dirPath"
        $images = Get-ChildItem -Path $dirPath -Recurse -Include $imageExtensions
        foreach ($img in $images) {
            $destPath = Join-Path $assetsDir $img.Name
            # If the image already exists in assets, append a number or just overwrite
            if (-not (Test-Path $destPath)) {
                Move-Item -Path $img.FullName -Destination $destPath
                Write-Host "Moved $($img.Name) to assets folder."
            } else {
                Write-Host "File $($img.Name) already exists in assets folder. Skipping."
            }
        }
    }
}

# 3. The HTML and CSS consolidation is already done by Antigravity directly.
# 4. Delete the old sub-folders completely
foreach ($subDir in $subDirsToSearch) {
    $dirPath = Join-Path $baseDir $subDir
    if (Test-Path $dirPath) {
        Remove-Item -Path $dirPath -Recurse -Force
        Write-Host "Deleted $dirPath folder completely."
    }
}

Write-Host "Cleanup and consolidation completed successfully."
