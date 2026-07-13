$port = if ($env:PORT) { [int]$env:PORT } else { 3001 }
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

$server = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $port)
$server.Start()
Write-Host "Whitaker Auto Body - Server running at http://localhost:$port"
[Console]::Out.Flush()

$pool = [System.Management.Automation.Runspaces.RunspaceFactory]::CreateRunspacePool(1, 20)
$pool.Open()

$handler = {
    param($client, $root)
    try {
        $stream = $client.GetStream()
        $stream.ReadTimeout = 2000
        $reader = [System.IO.StreamReader]::new($stream)
        $requestLine = $reader.ReadLine()
        if (-not $requestLine) { return }

        $parts = $requestLine -split ' '
        $rawPath = if ($parts.Count -ge 2) { $parts[1] } else { '/' }
        $rawPath = ($rawPath -split '\?')[0]
        if ($rawPath -eq '/') { $rawPath = '/index.html' }

        $filePath = Join-Path $root ($rawPath.TrimStart('/').Replace('/', '\'))

        $mimeMap = @{
            '.html' = 'text/html; charset=utf-8'
            '.css'  = 'text/css; charset=utf-8'
            '.js'   = 'application/javascript; charset=utf-8'
            '.png'  = 'image/png'
            '.jpg'  = 'image/jpeg'
            '.jpeg' = 'image/jpeg'
            '.gif'  = 'image/gif'
            '.svg'  = 'image/svg+xml'
            '.ico'  = 'image/x-icon'
            '.woff' = 'font/woff'
            '.woff2'= 'font/woff2'
            '.ttf'  = 'font/ttf'
            '.webp' = 'image/webp'
        }

        $writer = [System.IO.StreamWriter]::new($stream)
        $writer.NewLine = "`r`n"
        $writer.AutoFlush = $false

        if (Test-Path $filePath -PathType Leaf) {
            $ext  = [System.IO.Path]::GetExtension($filePath).ToLower()
            $mime = if ($mimeMap.ContainsKey($ext)) { $mimeMap[$ext] } else { 'application/octet-stream' }
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $writer.WriteLine('HTTP/1.1 200 OK')
            $writer.WriteLine("Content-Type: $mime")
            $writer.WriteLine("Content-Length: $($bytes.Length)")
            $writer.WriteLine('Cache-Control: no-cache')
            $writer.WriteLine('Connection: close')
            $writer.WriteLine('')
            $writer.Flush()
            $stream.Write($bytes, 0, $bytes.Length)
            $stream.Flush()
        } else {
            $body = [System.Text.Encoding]::UTF8.GetBytes('<html><body><h1>404 Not Found</h1></body></html>')
            $writer.WriteLine('HTTP/1.1 404 Not Found')
            $writer.WriteLine('Content-Type: text/html; charset=utf-8')
            $writer.WriteLine("Content-Length: $($body.Length)")
            $writer.WriteLine('Connection: close')
            $writer.WriteLine('')
            $writer.Flush()
            $stream.Write($body, 0, $body.Length)
            $stream.Flush()
        }
    } catch {}
    finally {
        try { $client.Close() } catch {}
    }
}

while ($true) {
    $client = $server.AcceptTcpClient()
    $ps = [System.Management.Automation.PowerShell]::Create()
    $ps.RunspacePool = $pool
    [void]$ps.AddScript($handler).AddArgument($client).AddArgument($root).BeginInvoke()
}