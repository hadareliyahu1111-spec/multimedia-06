param()
$ErrorActionPreference = "Continue"

# Resolve paths relative to this script location (avoids Hebrew path embedding issues)
$root     = $PSScriptRoot
$ffmpeg   = Join-Path $root "video\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe"
$audioDir = Join-Path $root "video\public\audio"

Write-Host ""
Write-Host "[1/2] Generating voiceover WAV files via Windows SAPI..."

Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$synth.SelectVoice("Microsoft Zira Desktop")
$synth.Rate = -2

$scenes = [ordered]@{
    "vo_scene2" = "The human brain generates an intention, in fifty microseconds. Your keyboard responds, in three hundred milliseconds. That gap? Six thousand lost moments. Every hour."
    "vo_scene3" = "NeuralSync Pro reads your neural intent, in under fifty milliseconds. No keyboard. No mouse. No voice commands. You think it. It happens."
    "vo_scene4" = "Fifty milliseconds. Ninety-nine point seven percent accuracy. And built from day one, for every human on earth."
    "vo_scene5" = "The future, doesn't wait for your hands."
}

foreach ($key in $scenes.Keys) {
    $wavPath = Join-Path $audioDir ($key + ".wav")
    $synth.SetOutputToWaveFile($wavPath)
    $synth.Speak($scenes[$key])
    $sizeKB = [math]::Round((Get-Item $wavPath).Length / 1KB, 1)
    Write-Host ("  OK: {0}.wav  ({1} KB)" -f $key, $sizeKB)
}
$synth.SetOutputToDefaultAudioDevice()
$synth.Dispose()

Write-Host ""
Write-Host "[2/2] Converting WAV to MP3 via Remotion ffmpeg..."

foreach ($key in $scenes.Keys) {
    $wavPath = Join-Path $audioDir ($key + ".wav")
    $mp3Path = Join-Path $audioDir ($key + ".mp3")

    $null = & $ffmpeg -i $wavPath -acodec libmp3lame -ab 128k -y $mp3Path

    if (Test-Path $mp3Path) {
        $sizeKB = [math]::Round((Get-Item $mp3Path).Length / 1KB, 1)
        Write-Host ("  OK: {0}.mp3  ({1} KB)" -f $key, $sizeKB)
        Remove-Item $wavPath
    } else {
        Write-Host ("  FAILED: {0}.mp3" -f $key)
    }
}

Write-Host ""
Write-Host "Done. Audio files in: $audioDir"
Get-ChildItem $audioDir -Filter "*.mp3" | ForEach-Object {
    Write-Host ("  {0,-35} {1,6} KB" -f $_.Name, [math]::Round($_.Length/1KB,1))
}
