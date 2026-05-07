$sourceDir = "C:\Users\Acer\.gemini\antigravity\brain\e75376f5-4333-458b-8034-be5d41430539"
$destDir = "$PSScriptRoot\images"

if (!(Test-Path $destDir)) { New-Item -ItemType Directory -Path $destDir }

Copy-Item "$sourceDir\service_hair_couture_1777966029483.png" "$destDir\service-hair.png" -Force
Copy-Item "$sourceDir\service_skin_care_1777966049322.png" "$destDir\service-skin.png" -Force
Copy-Item "$sourceDir\service_bridal_makeup_1777966070076.png" "$destDir\service-bridal.png" -Force
Copy-Item "$sourceDir\service_nail_art_1777966098046.png" "$destDir\service-nails.png" -Force
Copy-Item "$sourceDir\salon_before_hair_1777965056749.png" "$destDir\before.png" -Force
Copy-Item "$sourceDir\salon_after_hair_1777965077040.png" "$destDir\after.png" -Force
Copy-Item "$sourceDir\salon_ig_post1_1777965218559.png" "$destDir\ig1.png" -Force
Copy-Item "$sourceDir\salon_ig_post2_1777965254227.png" "$destDir\ig2.png" -Force
Copy-Item "$sourceDir\salon_ig_post3_1777965291053.png" "$destDir\ig3.png" -Force

Write-Host "----------------------------------------------------"
Write-Host "All premium images have been successfully copied!" -ForegroundColor Green
Write-Host "----------------------------------------------------"
Pause
