$folder = 'C:\WORK\vs code\webdev-learning-hub'
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://localhost:8080/')
$listener.Start()
Write-Host "Server running at http://localhost:8080/"
while ($true) {
    $context = $listener.GetContext()
    $requestPath = $context.Request.Url.LocalPath.TrimStart('/')
    if ($requestPath -eq '') { $requestPath = 'index.html' }
    $localPath = Join-Path $folder $requestPath
    if (-not (Test-Path $localPath)) {
        $context.Response.StatusCode = 404
        $body = [System.Text.Encoding]::UTF8.GetBytes('404 Not Found')
        $context.Response.OutputStream.Write($body, 0, $body.Length)
        $context.Response.Close()
        continue
    }
    $bytes = [System.IO.File]::ReadAllBytes($localPath)
    $context.Response.ContentLength64 = $bytes.Length
    $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    $context.Response.OutputStream.Close()
}
