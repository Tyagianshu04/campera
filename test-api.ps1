# Test Signup API
$headers = @{
    "Content-Type" = "application/json"
}

$body = @{
    name = "Integration Test User"
    email = "integration@test.com"
    password = "test123456"
    role = "student"
    college = "Test College"
    branch = "Computer Science"
    year = "2nd Year"
} | ConvertTo-Json

Write-Host "Testing signup API..." -ForegroundColor Yellow
Write-Host "Endpoint: http://localhost:5000/api/auth/register" -ForegroundColor Cyan
Write-Host "Payload:" -ForegroundColor Cyan
Write-Host $body

try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method POST -Headers $headers -Body $body
    Write-Host "`n✓ SUCCESS!" -ForegroundColor Green
    Write-Host "Message: $($response.message)" -ForegroundColor Green
    Write-Host "User Email: $($response.user.email)" -ForegroundColor Green
    Write-Host "User ID: $($response.user.id)" -ForegroundColor Green
    Write-Host "Role: $($response.user.role)" -ForegroundColor Green
} catch {
    Write-Host "`n✗ ERROR!" -ForegroundColor Red
    Write-Host "Status: $($_.Exception.Response.StatusCode.value__)" -ForegroundColor Red
    Write-Host "Message: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.ErrorDetails) {
        Write-Host "Details: $($_.ErrorDetails.Message)" -ForegroundColor Red
    }
}
